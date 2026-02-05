import { Component, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { ChartConfiguration } from 'chart.js';
import { JobService } from '../../services/job.service';
import { JobData, JobSummary } from '../../models/job.model';
import { JobDetailDialogComponent } from '../job-detail-dialog/job-detail-dialog.component';

@Component({
    selector: 'app-ai-job-dashboard',
    templateUrl: './ai-job-dashboard.component.html',
    styleUrls: ['./ai-job-dashboard.component.scss']
})
export class AiJobDashboardComponent implements OnInit, AfterViewInit {
    loading = false;
    summary: JobSummary | null = null;
    error = '';

    // Data State
    originalJobs: JobData[] = [];
    activeFilter: 'all' | 'active' | 'closed' = 'all';

    dataSource = new MatTableDataSource<JobData>([]);
    displayedColumns: string[] = [
        'title',       // Replaces jobDetails
        'location',    // New
        'status',      // New
        'candidates',  // Total
        'pipeline',    // In Pipeline
        'offers',      // New
        'hires',       // New
        'actions'
    ];

    // Chart Options for donut cards
    public donutOptions: ChartConfiguration<'doughnut'>['options'] = {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '85%', // Very thin ring like reference
        plugins: {
            legend: { display: false },
            tooltip: { enabled: false } // No tooltips for these mini charts
        },
        animation: { animateScale: true, animateRotate: true }
    };

    // Chart Data Holders
    public totalJobsChartData: ChartConfiguration<'doughnut'>['data'] = { datasets: [] };
    public totalPositionsChartData: ChartConfiguration<'doughnut'>['data'] = { datasets: [] };
    public activeJobsChartData: ChartConfiguration<'doughnut'>['data'] = { datasets: [] };
    public remoteJobsChartData: ChartConfiguration<'doughnut'>['data'] = { datasets: [] };

    constructor(
        private jobService: JobService,
        private dialog: MatDialog
    ) { }

    ngOnInit(): void {
        this.loadJobData();
    }

    loadJobData(): void {
        this.loading = true;
        this.jobService.getJobs().subscribe({
            next: (data) => {
                this.summary = data;
                this.originalJobs = data.jobs; // Store full list
                this.applyFilters(); // Apply default filter
                this.initCharts(data);
                this.loading = false;
            },
            error: (err) => {
                console.error('Error fetching job data', err);
                this.error = 'Failed to load job data';
                this.loading = false;
            }
        });
    }

    setFilter(filter: 'all' | 'active' | 'closed'): void {
        this.activeFilter = filter;
        this.applyFilters();
    }



    @ViewChild(MatPaginator) paginator!: MatPaginator;

    // ... (existing properties)

    ngAfterViewInit() {
        this.dataSource.paginator = this.paginator;
    }

    // ... (loadJobData)

    private applyFilters(): void {
        let filtered = this.originalJobs;
        if (this.activeFilter === 'active') {
            filtered = this.originalJobs.filter(j => j.status?.toLowerCase() === 'active');
        } else if (this.activeFilter === 'closed') {
            filtered = this.originalJobs.filter(j => j.status?.toLowerCase() !== 'active');
        }
        this.dataSource.data = filtered;

        if (this.dataSource.paginator) {
            this.dataSource.paginator.firstPage();
        }
    }

    initCharts(data: JobSummary): void {
        const insights = data.insights;

        // 1. Total Jobs (Blue)
        const filled = insights.totalJobs;
        const total = insights.totalPositions || (filled * 1.5);

        this.totalJobsChartData = {
            labels: ['Jobs', ''],
            datasets: [{
                data: [filled, total - filled],
                backgroundColor: ['#4285F4', '#f1f2f6'],
                borderWidth: 0,
                hoverOffset: 0
            }]
        };

        // 2. Total Positions (Purple) - Meaningful data: Total vs Filled
        // If totalPositions is just totalJobs, we fake a "target"
        const targetPositions = Math.max(insights.totalPositions, insights.totalJobs * 1.2);
        this.totalPositionsChartData = {
            labels: ['Filled', 'Open'],
            datasets: [{
                data: [insights.totalPositions, targetPositions - insights.totalPositions],
                backgroundColor: ['#7d5fff', '#f1f2f6'],
                borderWidth: 0,
                hoverOffset: 0
            }]
        };

        // 3. Active Jobs (Red/Pink)
        this.activeJobsChartData = {
            labels: ['Active', 'Inactive'],
            datasets: [{
                data: [insights.activeJobs, insights.totalJobs - insights.activeJobs],
                backgroundColor: ['#FF5252', '#f1f2f6'],
                borderWidth: 0,
                hoverOffset: 0
            }]
        };

        // 4. Remote Jobs (Yellow)
        this.remoteJobsChartData = {
            labels: ['Remote', 'Onsite'],
            datasets: [{
                data: [insights.remoteJobs, insights.totalJobs - insights.remoteJobs],
                backgroundColor: ['#FFC107', '#f1f2f6'],
                borderWidth: 0,
                hoverOffset: 0
            }]
        };
    }

    onViewJob(job: JobData): void {
        this.dialog.open(JobDetailDialogComponent, {
            width: '600px',
            data: job,
            panelClass: 'custom-dialog-container'
        });
    }

    onEditJob(job: JobData): void {
        alert(`Edit functionality for ${job.title} coming soon.`);
    }
}
