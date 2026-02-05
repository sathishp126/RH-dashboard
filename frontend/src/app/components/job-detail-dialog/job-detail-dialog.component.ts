import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { JobData } from '../../models/job.model';

@Component({
    selector: 'app-job-detail-dialog',
    templateUrl: './job-detail-dialog.component.html',
    styleUrls: ['./job-detail-dialog.component.scss']
})
export class JobDetailDialogComponent {
    constructor(
        public dialogRef: MatDialogRef<JobDetailDialogComponent>,
        @Inject(MAT_DIALOG_DATA) public job: JobData
    ) { }

    close(): void {
        this.dialogRef.close();
    }
}
