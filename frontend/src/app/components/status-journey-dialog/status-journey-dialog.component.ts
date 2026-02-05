import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { CandidateData } from '../../models/dashboard.model';

interface AuditLog {
    status: string;
    created_at: number;
    updated_at?: number;
    shortlisting_score?: number;
    ai_score?: number;
    screening_score?: number;
    shortlisting_comments?: string;
    ai_comments?: string;
    screening_comments?: string;
}

@Component({
    selector: 'app-status-journey-dialog',
    templateUrl: './status-journey-dialog.component.html',
    styleUrls: ['./status-journey-dialog.component.scss']
})
export class StatusJourneyDialogComponent implements OnInit {
    loading = true;
    auditLogs: AuditLog[] = [];

    constructor(
        public dialogRef: MatDialogRef<StatusJourneyDialogComponent>,
        @Inject(MAT_DIALOG_DATA) public candidate: CandidateData
    ) { }

    ngOnInit(): void {
        // Simulate API fetch
        setTimeout(() => {
            this.auditLogs = this.generateMockAudits(this.candidate);
            this.loading = false;
        }, 1000);
    }

    close(): void {
        this.dialogRef.close();
    }

    formatDate(timestamp: number): string {
        if (!timestamp) return '—';
        return new Date(timestamp * 1000).toLocaleString();
    }

    getStatusClass(status: string): string {
        const s = status.toLowerCase();
        if (s.includes('reject')) return 'status-rejected';
        if (s.includes('shortlist')) return 'status-shortlisted';
        if (s.includes('screen')) return 'status-interview'; // repurposed color
        return 'status-default';
    }

    getScoreColor(score?: number): string {
        if (score === undefined) return '#6c757d';
        if (score >= 70) return '#28a745';
        if (score >= 40) return '#ffc107';
        return '#dc3545';
    }

    private generateMockAudits(c: CandidateData): AuditLog[] {
        // Generate logical timeline based on candidate data
        const logs: AuditLog[] = [];

        // Latest status
        logs.push({
            status: c.status,
            created_at: c.updatedAt || Date.now(),
            shortlisting_comments: 'Status updated to ' + c.status
        });

        // Screening
        if (c.screenedAt) {
            logs.push({
                status: 'Screening Completed',
                created_at: c.screenedAt,
                screening_score: c.screeningScore,
                screening_comments: c.screeningComments || 'Candidate performed well in communication.'
            });
        }

        // AI Scoring
        if (c.aiScoredAt) {
            logs.push({
                status: 'AI Scoring Completed',
                created_at: c.aiScoredAt,
                ai_score: c.aiScore,
                ai_comments: c.aiComments || 'Strong match for Python and Angular skills.'
            });
        }

        // Shortlisting
        if (c.shortlistedAt) {
            logs.push({
                status: 'Shortlisted',
                created_at: c.shortlistedAt,
                shortlisting_score: c.shortlistingScore,
                shortlisting_comments: c.shortlistingComments || 'Resume matches 80% of keywords.'
            });
        }

        // Created
        logs.push({
            status: 'Applied',
            created_at: c.createdAt || 0
        });

        return logs;
    }
}
