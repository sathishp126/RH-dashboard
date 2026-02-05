const express = require('express');
const rhClient = require('../services/rhClient');
const config = require('../config');

const router = express.Router();

/**
 * GET /api/jobs
 * Returns list of jobs aggregated from tracking data
 */
router.get('/', async (req, res) => {
    try {
        const orgId = req.query.org_id || config.defaults.orgId;

        // Build params
        const params = {};
        if (orgId) params.org_id = orgId;

        // Fetch tracking data instead of jobs endpoint
        // This ensures we get real data about active jobs with candidates
        const trackingData = await rhClient.getTracking(params);
        const records = Array.isArray(trackingData) ? trackingData : [];

        // Group by Job ID to create "Job Listings"
        const jobMap = new Map();

        records.forEach(record => {
            const jobId = record.job_id || 'Unknown';
            if (!jobMap.has(jobId)) {
                jobMap.set(jobId, {
                    id: jobId,
                    jobId: `#${jobId}`,
                    // Metadata we don't have (fallback to generic)
                    title: `Job Role ${jobId}`,
                    company: `Organization ${record.org_id || 'N/A'}`,
                    location: 'Location not specified',
                    type: 'Full Time',
                    workMode: 'Onsite',
                    sector: 'Tech',
                    interviewStatus: 'Processing',
                    openings: 1, // Default
                    experience: 'Not specified',
                    salaryRange: 'Competitive',
                    postedDate: new Date().toLocaleDateString(), // Placeholder
                    closingDate: 'Open',
                    status: 'Active',
                    // Aggregated Stats
                    candidateCount: 0,
                    activeCandidates: 0
                });
            }

            const job = jobMap.get(jobId);
            job.candidateCount++;

            // Check if active status
            const status = (record.status || '').toLowerCase();
            if (!status.includes('reject') && !status.includes('withdraw')) {
                job.activeCandidates++;
            }
        });

        const jobs = Array.from(jobMap.values());

        // Calculate Global Insights from Aggregated Data
        const totalJobs = jobs.length;
        const totalPositions = totalJobs; // Simple assumption since openings unknown
        const activeJobsCount = jobs.filter(j => j.candidateCount > 0).length; // Jobs with activity
        const remoteJobsCount = 0; // Unknown

        const summary = {
            insights: {
                totalJobs,
                totalPositions,
                activeJobs: activeJobsCount,
                activeJobsPercentage: totalJobs > 0 ? Math.round((activeJobsCount / totalJobs) * 100) : 0,
                remoteJobs: remoteJobsCount,
                remoteJobsPercentage: 0
            },
            jobTypes: [],
            workModes: [],
            topSectors: [],
            jobs
        };

        res.json(summary);

    } catch (error) {
        console.error('Error in /api/jobs:', error);
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
