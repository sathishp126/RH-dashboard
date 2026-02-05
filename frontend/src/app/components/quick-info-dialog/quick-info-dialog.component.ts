import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { CandidateData } from '../../models/dashboard.model';

@Component({
    selector: 'app-quick-info-dialog',
    templateUrl: './quick-info-dialog.component.html',
    styleUrls: ['./quick-info-dialog.component.scss']
})
export class QuickInfoDialogComponent implements OnInit {
    loading = true;
    candidate: CandidateData;

    constructor(
        public dialogRef: MatDialogRef<QuickInfoDialogComponent>,
        @Inject(MAT_DIALOG_DATA) public data: CandidateData
    ) {
        this.candidate = data;
    }

    ngOnInit(): void {
        // Simulate loading
        setTimeout(() => {
            this.loading = false;
        }, 800);
    }

    close(): void {
        this.dialogRef.close();
    }

    formatDate(timestamp?: number): string {
        if (!timestamp) return '—';
        return new Date(timestamp * 1000).toLocaleString();
    }

    getStatusClass(status: string): string {
        const s = status.toLowerCase();
        if (s.includes('reject')) return 'status-rejected';
        if (s.includes('shortlist')) return 'status-shortlisted';
        if (s.includes('screen')) return 'status-interview';
        return 'status-default';
    }
}
