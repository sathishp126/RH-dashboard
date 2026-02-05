import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

// Material imports
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSortModule } from '@angular/material/sort';
import { MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatBadgeModule } from '@angular/material/badge';
import { MatMenuModule } from '@angular/material/menu';

// Charts
import { NgChartsModule } from 'ng2-charts';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { SummaryCardsComponent } from './components/summary-cards/summary-cards.component';
import { StatusPieChartComponent } from './components/status-pie-chart/status-pie-chart.component';
import { TimelineChartComponent } from './components/timeline-chart/timeline-chart.component';
import { CandidatesTableComponent } from './components/candidates-table/candidates-table.component';
import { CandidateDetailDialogComponent } from './components/candidate-detail-dialog/candidate-detail-dialog.component';
import { JobDetailDialogComponent } from './components/job-detail-dialog/job-detail-dialog.component';
import { AiJobDashboardComponent } from './components/ai-job-dashboard/ai-job-dashboard.component';
import { AiCandidateDashboardComponent } from './components/ai-candidate-dashboard/ai-candidate-dashboard.component';
import { QuickInfoDialogComponent } from './components/quick-info-dialog/quick-info-dialog.component';
import { StatusJourneyDialogComponent } from './components/status-journey-dialog/status-journey-dialog.component';

@NgModule({
  declarations: [
    AppComponent,
    DashboardComponent,
    SummaryCardsComponent,
    StatusPieChartComponent,
    TimelineChartComponent,
    CandidatesTableComponent,
    CandidateDetailDialogComponent,
    JobDetailDialogComponent,
    AiJobDashboardComponent,
    AiCandidateDashboardComponent,
    QuickInfoDialogComponent,
    StatusJourneyDialogComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    HttpClientModule,
    FormsModule,
    ReactiveFormsModule,
    AppRoutingModule,
    // Material
    MatCardModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatDialogModule,
    MatButtonModule,
    MatIconModule,
    MatChipsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatProgressSpinnerModule,
    MatToolbarModule,
    MatBadgeModule,
    MatMenuModule,
    // Charts
    NgChartsModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
