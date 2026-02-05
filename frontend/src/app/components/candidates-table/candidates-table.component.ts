import { Component, Input, ViewChild, OnChanges, AfterViewInit } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatDialog } from '@angular/material/dialog';
import { CandidateData } from '../../models/dashboard.model';
import { CandidateDetailDialogComponent } from '../candidate-detail-dialog/candidate-detail-dialog.component';
import { QuickInfoDialogComponent } from '../quick-info-dialog/quick-info-dialog.component';
import { StatusJourneyDialogComponent } from '../status-journey-dialog/status-journey-dialog.component';
import { CandidateService } from '../../services/candidate.service';

@Component({
  selector: 'app-candidates-table',
  templateUrl: './candidates-table.component.html',
  styleUrls: ['./candidates-table.component.scss']
})
export class CandidatesTableComponent implements OnChanges, AfterViewInit {
  @Input() candidates: CandidateData[] = [];

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  displayedColumns: string[] = [
    'id',
    'candidateId',
    'jobId',
    'status',
    'shortlistingScore',
    'aiScore',
    'screeningScore',
    'updatedAt',
    'actions'
  ];

  dataSource = new MatTableDataSource<CandidateData>([]);

  constructor(
    private dialog: MatDialog,
    private candidateService: CandidateService
  ) { }

  ngOnChanges(): void {
    this.dataSource.data = this.candidates;
    if (this.paginator) {
      this.dataSource.paginator = this.paginator;
    }
    if (this.sort) {
      this.dataSource.sort = this.sort;
    }
  }

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  /**
   * Open candidate detail dialog
   */
  openCandidateDetail(candidate: CandidateData): void {
    // Fetch full profile if not present (assuming candidate currently only has tracking info)
    const cid = candidate.candidateId;
    if (cid) {
      this.candidateService.getCandidatesByIds([cid]).subscribe({
        next: (profiles) => {
          if (profiles && profiles.length > 0) {
            const profile = profiles[0];
            // Merge or pass both
            const fullData = {
              ...candidate,
              name: profile.personal_info.full_name,
              email: profile.personal_info.email,
              fullProfile: profile // Pass full profile object
            };

            this.dialog.open(CandidateDetailDialogComponent, {
              width: '800px',
              maxHeight: '90vh',
              data: fullData
            });
          } else {
            // Fallback if no profile found (just show tracking info)
            this.dialog.open(CandidateDetailDialogComponent, {
              width: '800px',
              maxHeight: '90vh',
              data: candidate
            });
          }
        },
        error: (err) => {
          console.error('Failed to fetch profile', err);
          // Open with existing data
          this.dialog.open(CandidateDetailDialogComponent, {
            width: '800px',
            maxHeight: '90vh',
            data: candidate
          });
        }
      });
    } else {
      this.dialog.open(CandidateDetailDialogComponent, {
        width: '800px',
        maxHeight: '90vh',
        data: candidate
      });
    }
  }

  /**
   * Get status badge class
   */
  getStatusClass(status?: string): string {
    const statusLower = (status || '').toLowerCase();

    if (statusLower.includes('rejected')) return 'status-rejected';
    if (statusLower.includes('interview')) return 'status-interview';
    if (statusLower.includes('shortlist')) return 'status-shortlisted';
    if (statusLower.includes('new')) return 'status-new';
    if (statusLower.includes('hired')) return 'status-hired';

    // Additional standard mappings
    if (statusLower.includes('ready')) return 'status-shortlisted';

    return 'status-default';
  }

  /**
   * Get score color class
   */
  getScoreClass(score?: number): string {
    if (score === undefined || score === null) return 'score-low';
    if (score >= 70) return 'score-high';
    if (score >= 40) return 'score-medium';
    return 'score-low';
  }

  /**
   * Format timestamp to date string
   */
  formatDate(timestamp?: number): string {
    if (!timestamp) return 'N/A';
    // Handle both seconds (API) and milliseconds if any
    const ts = timestamp > 10000000000 ? timestamp : timestamp * 1000;
    return new Date(ts).toLocaleDateString() + ' ' + new Date(ts).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }

  onQuickInfo(candidate: CandidateData, event: Event): void {
    event.stopPropagation();
    this.dialog.open(QuickInfoDialogComponent, {
      width: '500px',
      data: candidate,
      panelClass: 'custom-dialog-container'
    });
  }

  onStatusJourney(candidate: CandidateData, event: Event): void {
    event.stopPropagation();
    this.dialog.open(StatusJourneyDialogComponent, {
      width: '600px',
      data: candidate,
      panelClass: 'custom-dialog-container'
    });
  }

  onViewCandidate(candidate: CandidateData, event: Event): void {
    event.stopPropagation();
    this.openCandidateDetail(candidate);
  }
}
