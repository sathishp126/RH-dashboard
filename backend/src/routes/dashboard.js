const express = require('express');
const rhClient = require('../services/rhClient');
const config = require('../config');

const router = express.Router();

/**
 * GET /api/dashboard/summary
 * Returns aggregated summary of candidates, statuses, and scores
 */
router.get('/summary', async (req, res) => {
    try {
        const orgId = req.query.org_id || config.defaults.orgId;
        const jobIds = req.query.job_ids || config.defaults.jobIds;

        // Build params object, only adding fields if they have values
        const params = {};
        if (orgId) params.org_id = orgId;
        if (jobIds) params.job_id = jobIds;

        // Fetch tracking data
        const trackingData = await rhClient.getTracking(params);

        // Ensure we have an array
        const records = Array.isArray(trackingData) ? trackingData : [];

        // Calculate summary statistics
        const totalCandidates = records.length;

        // Status counts
        const statusMap = new Map();
        records.forEach(record => {
            const status = record.status || 'Unknown';
            statusMap.set(status, (statusMap.get(status) || 0) + 1);
        });

        const statusCounts = Array.from(statusMap.entries()).map(([status, count]) => ({
            status,
            count,
        }));

        // Average scores
        let totalShortlisting = 0;
        let totalAi = 0;
        let totalScreening = 0;
        let shortlistingCount = 0;
        let aiCount = 0;
        let screeningCount = 0;

        records.forEach(record => {
            if (record.shortlisting_score != null && record.shortlisting_score > 0) {
                totalShortlisting += record.shortlisting_score;
                shortlistingCount++;
            }
            if (record.ai_score != null && record.ai_score > 0) {
                totalAi += record.ai_score;
                aiCount++;
            }
            if (record.screening_score != null && record.screening_score > 0) {
                totalScreening += record.screening_score;
                screeningCount++;
            }
        });

        const avgScores = {
            shortlisting: shortlistingCount > 0 ? Math.round(totalShortlisting / shortlistingCount) : 0,
            ai: aiCount > 0 ? Math.round(totalAi / aiCount) : 0,
            screening: screeningCount > 0 ? Math.round(totalScreening / screeningCount) : 0,
        };

        // Per-job breakdown
        const jobMap = new Map();
        records.forEach(record => {
            const jobId = record.job_id || 'Unknown';
            if (!jobMap.has(jobId)) {
                jobMap.set(jobId, {
                    jobId,
                    totalCandidates: 0,
                    statusCounts: new Map(),
                });
            }

            const job = jobMap.get(jobId);
            job.totalCandidates++;

            const status = record.status || 'Unknown';
            job.statusCounts.set(status, (job.statusCounts.get(status) || 0) + 1);
        });

        const jobs = Array.from(jobMap.values()).map(job => ({
            jobId: job.jobId,
            totalCandidates: job.totalCandidates,
            statusCounts: Array.from(job.statusCounts.entries()).map(([status, count]) => ({
                status,
                count,
            })),
        }));

        res.json({
            summary: {
                totalCandidates,
                statusCounts,
                avgScores,
            },
            jobs,
        });
    } catch (error) {
        console.error('Error in /summary:', error);
        res.status(500).json({ error: error.message });
    }
});

/**
 * GET /api/dashboard/timeline
 * Returns timeline data grouped by date and status
 */
router.get('/timeline', async (req, res) => {
    try {
        const orgId = req.query.org_id || config.defaults.orgId;
        const jobIds = req.query.job_ids || config.defaults.jobIds;

        // Build params object, only adding fields if they have values
        const params = {};
        if (orgId) params.org_id = orgId;
        if (jobIds) params.job_id = jobIds;

        // Fetch tracking data
        const trackingData = await rhClient.getTracking(params);

        const records = Array.isArray(trackingData) ? trackingData : [];

        // Group by date and status
        const timelineMap = new Map();

        records.forEach(record => {
            if (!record.updated_at) return;

            // Convert UNIX timestamp to date string (YYYY-MM-DD)
            const date = new Date(record.updated_at * 1000).toISOString().split('T')[0];
            const status = record.status || 'Unknown';
            const key = `${date}|${status}`;

            if (!timelineMap.has(key)) {
                timelineMap.set(key, {
                    date,
                    status,
                    count: 0,
                });
            }

            timelineMap.get(key).count++;
        });

        // Convert to array and sort by date
        const timeline = Array.from(timelineMap.values()).sort((a, b) => {
            return a.date.localeCompare(b.date);
        });

        res.json({ timeline });
    } catch (error) {
        console.error('Error in /timeline:', error);
        res.status(500).json({ error: error.message });
    }
});

/**
 * GET /api/dashboard/candidates
 * Returns enriched candidate data with tracking info and personal details
 */
router.get('/candidates', async (req, res) => {
    try {
        const orgId = req.query.org_id || config.defaults.orgId;
        const jobIds = req.query.job_ids || config.defaults.jobIds;

        // Build params object, only adding fields if they have values
        const params = {};
        if (orgId) params.org_id = orgId;
        if (jobIds) params.job_id = jobIds;

        // Fetch tracking data
        const trackingData = await rhClient.getTracking(params);

        const records = Array.isArray(trackingData) ? trackingData : [];

        if (records.length === 0) {
            return res.json({ candidates: [] });
        }

        // Extract unique candidate IDs
        const candidateIds = [...new Set(records.map(r => r.candidate_id).filter(Boolean))];

        if (candidateIds.length === 0) {
            return res.json({ candidates: [] });
        }

        // Fetch candidate details in batches (max 50 per request)
        const batchSize = 50;
        const candidateDetailsMap = new Map();

        for (let i = 0; i < candidateIds.length; i += batchSize) {
            const batch = candidateIds.slice(i, i + batchSize);
            const candidateDetails = await rhClient.getCandidates(batch);

            const detailsArray = Array.isArray(candidateDetails) ? candidateDetails : [];
            detailsArray.forEach(candidate => {
                candidateDetailsMap.set(String(candidate.id), candidate);
            });
        }

        // Merge tracking data with candidate details
        const candidates = records.map(record => {
            const candidateDetail = candidateDetailsMap.get(String(record.candidate_id)) || {};
            const personalInfo = candidateDetail.personal_info || {};
            const location = candidateDetail.location?.current || {};
            const skills = candidateDetail.skills || {};
            const professionalSummary = candidateDetail.professional_summary || {};

            return {
                candidateId: record.candidate_id,
                jobId: record.job_id,
                status: record.status,
                orgId: record.org_id,
                wsId: record.ws_id,
                agentId: record.agent_id,
                shortlistingScore: record.shortlisting_score || 0,
                shortlistingComments: record.shortlisting_comments || '',
                shortlistedAt: record.shortlisted_at,
                aiScore: record.ai_score || 0,
                aiComments: record.ai_comments || '',
                aiScoredAt: record.ai_scored_at,
                screeningScore: record.screening_score || 0,
                screeningComments: record.screening_comments || '',
                screenedAt: record.screened_at,
                updatedAt: record.updated_at,
                createdAt: record.created_at,
                // Candidate details
                name: personalInfo.full_name || 'N/A',
                email: personalInfo.emails?.[0]?.value || 'N/A',
                phone: personalInfo.phones?.[0] ?
                    `${personalInfo.phones[0].country_code} ${personalInfo.phones[0].number}` : 'N/A',
                location: location.city && location.country ?
                    `${location.city}, ${location.state || ''} ${location.country}`.trim() : 'N/A',
                primarySkills: skills.primary_skills || [],
                secondarySkills: skills.secondary_skills || [],
                tools: skills.tools || [],
                frameworks: skills.frameworks || [],
                currentCompany: professionalSummary.current_employer || 'N/A',
                currentRole: professionalSummary.current_job_title || 'N/A',
                totalExperience: professionalSummary.total_experience_years || 0,
                // Full candidate object for detail view
                fullProfile: candidateDetail,
            };
        });

        res.json({ candidates });
    } catch (error) {
        console.error('Error in /candidates:', error);
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
