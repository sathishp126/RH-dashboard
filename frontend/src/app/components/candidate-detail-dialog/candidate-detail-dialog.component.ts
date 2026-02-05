import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { CandidateData } from '../../models/dashboard.model';

@Component({
  selector: 'app-candidate-detail-dialog',
  templateUrl: './candidate-detail-dialog.component.html',
  styleUrls: ['./candidate-detail-dialog.component.scss']
})
export class CandidateDetailDialogComponent {
  constructor(
    public dialogRef: MatDialogRef<CandidateDetailDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public candidate: CandidateData
  ) { }

  close(): void {
    this.dialogRef.close();
  }

  formatDate(timestamp?: number): string {
    if (!timestamp) return 'N/A';
    return new Date(timestamp * 1000).toLocaleString();
  }

  getScoreClass(score?: number): string {
    if (!score) return 'score-low';
    if (score >= 70) return 'score-high';
    if (score >= 40) return 'score-medium';
    return 'score-low';
  }
}
