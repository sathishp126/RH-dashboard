import { Component, OnInit } from '@angular/core';
import { ChartConfiguration } from 'chart.js';
import { TrackingService } from '../../services/tracking.service';
import { CandidateData } from '../../models/dashboard.model';
import { TrackingRecord } from '../../models/tracking.model';

@Component({
    selector: 'app-ai-candidate-dashboard',
    templateUrl: './ai-candidate-dashboard.component.html',
    styleUrls: ['./ai-candidate-dashboard.component.scss']
})
export class AiCandidateDashboardComponent implements OnInit {
    candidates: CandidateData[] = [];
    filteredCandidates: CandidateData[] = [];
    loading = true;
    error = '';

    // UI State
    searchQuery = '';
    activeFilter: 'all' | 'active' | 'rejected' = 'all';

    // KPIs derived from Real Data
    totalCount = 0;
    avgShortlist = 0;
    avgAi = 0;
    avgScreen = 0;

    // Chart Options (Mini Donut)
    public donutOptions: ChartConfiguration<'doughnut'>['options'] = {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '85%',
        plugins: {
            legend: { display: false },
            tooltip: { enabled: false }
        },
        animation: { animateScale: true, animateRotate: true }
    };

    // Chart Data Holders
    public totalCandidatesChartData: ChartConfiguration<'doughnut'>['data'] = { datasets: [] };
    public shortlistChartData: ChartConfiguration<'doughnut'>['data'] = { datasets: [] };
    public aiScoreChartData: ChartConfiguration<'doughnut'>['data'] = { datasets: [] };
    public screenScoreChartData: ChartConfiguration<'doughnut'>['data'] = { datasets: [] };

    // Advanced Charts
    public funnelChartData: ChartConfiguration<'bar'>['data'] = { datasets: [] };
    public statusChartData: ChartConfiguration<'doughnut'>['data'] = { datasets: [] };

    // Common Chart Options
    public funnelOptions: ChartConfiguration<'bar'>['options'] = {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
            x: { display: false, grid: { display: false } },
            y: { ticks: { color: '#94a3b8' }, grid: { display: false } }
        }
    };

    public statusOptions: ChartConfiguration<'doughnut'>['options'] = {
        responsive: true,
        cutout: '70%',
        plugins: { legend: { position: 'right', labels: { color: '#94a3b8', boxWidth: 10 } } }
    };

    constructor(private trackingService: TrackingService) { }

    ngOnInit(): void {
        this.loadRealData();
    }

    loadRealData(): void {
        this.loading = true;
        this.trackingService.getTracking({}).subscribe({
            next: (records: TrackingRecord[]) => {
                this.processData(records);
                this.loading = false;
            },
            error: (err) => {
                console.error('API Error', err);
                this.error = 'Failed to load live data';
                this.loading = false;
            }
        });
    }

    processData(records: TrackingRecord[]): void {
        // Map TrackingRecord to CandidateData (View Model)
        this.candidates = records.map(r => ({
            id: r.id,
            candidateId: r.candidate_id,
            jobId: r.job_id,
            status: r.status,
            shortlistingScore: r.shortlisting_score || 0,
            aiScore: r.ai_score || 0,
            screeningScore: r.screening_score || 0,
            updatedAt: r.updated_at,
            name: '', // Fetched on demand details
            email: ''
        }));

        this.filteredCandidates = [...this.candidates];

        // Compute KPIs
        this.totalCount = this.candidates.length;

        const slScores = this.candidates
            .map(c => c.shortlistingScore || 0)
            .filter(s => s > 0);
        this.avgShortlist = slScores.length ? Math.round(slScores.reduce((a, b) => a + b, 0) / slScores.length) : 0;

        const aiScores = this.candidates
            .map(c => c.aiScore || 0)
            .filter(s => s > 0);
        this.avgAi = aiScores.length ? Math.round(aiScores.reduce((a, b) => a + b, 0) / aiScores.length) : 0;

        const scScores = this.candidates
            .map(c => c.screeningScore || 0)
            .filter(s => s > 0);
        this.avgScreen = scScores.length ? Math.round(scScores.reduce((a, b) => a + b, 0) / scScores.length) : 0;

        // Init Charts
        this.initKPICharts();
        this.initAdvancedCharts(this.candidates);

        // Initial Filter
        this.applyFilters();
    }

    initKPICharts() {
        // 1. Total (Blue)
        this.totalCandidatesChartData = {
            labels: ['Total', ''],
            datasets: [{ data: [100, 0], backgroundColor: ['#4285F4', '#f1f2f6'], borderWidth: 0 }]
        };
        // 2. Shortlist (Pink)
        this.shortlistChartData = {
            labels: ['Score', ''],
            datasets: [{ data: [this.avgShortlist, 100 - this.avgShortlist], backgroundColor: ['#FF5252', '#f1f2f6'], borderWidth: 0 }]
        };
        // 3. AI (Amber)
        this.aiScoreChartData = {
            labels: ['Score', ''],
            datasets: [{ data: [this.avgAi, 100 - this.avgAi], backgroundColor: ['#FFC107', '#f1f2f6'], borderWidth: 0 }]
        };
        // 4. Screen (Purple)
        this.screenScoreChartData = {
            labels: ['Score', ''],
            datasets: [{ data: [this.avgScreen, 100 - this.avgScreen], backgroundColor: ['#7d5fff', '#f1f2f6'], borderWidth: 0 }]
        };
    }

    initAdvancedCharts(candidates: CandidateData[]): void {
        // Status Counts
        const statusCounts: { [key: string]: number } = {};
        let active = 0, rejected = 0;

        candidates.forEach(c => {
            const s = (c.status || 'Unknown');
            statusCounts[s] = (statusCounts[s] || 0) + 1;
            if (this.isRejected(s)) rejected++; else active++;
        });

        // 1. Funnel (Top 5 Statuses or Logic)
        const entries = Object.entries(statusCounts).sort((a, b) => b[1] - a[1]).slice(0, 5);
        this.funnelChartData = {
            labels: entries.map(e => e[0].replace('Ready for ', '')), // Shorten labels
            datasets: [{
                data: entries.map(e => e[1]),
                backgroundColor: ['#6366f1', '#8b5cf6', '#d946ef', '#ec4899', '#10b981'],
                barPercentage: 0.6,
                borderRadius: 4
            }]
        };

        // 2. Donut (Active vs Rejected)
        this.statusChartData = {
            labels: ['Active', 'Rejected'],
            datasets: [{
                data: [active, rejected],
                backgroundColor: ['#6366f1', '#ef4444'],
                hoverOffset: 4
            }]
        };
    }

    // --- Filter Logic ---

    setFilter(filter: 'all' | 'active' | 'rejected'): void {
        this.activeFilter = filter;
        this.applyFilters();
    }

    applySearch(): void {
        this.applyFilters();
    }

    private applyFilters(): void {
        let temp = this.candidates;

        // 1. Status Filter
        if (this.activeFilter === 'active') {
            temp = temp.filter(c => !this.isRejected(c.status));
        } else if (this.activeFilter === 'rejected') {
            temp = temp.filter(c => this.isRejected(c.status));
        }

        // 2. Search Filter
        if (this.searchQuery.trim()) {
            const q = this.searchQuery.toLowerCase();
            temp = temp.filter(c =>
                (c.candidateId || '').toLowerCase().includes(q) ||
                (String(c.jobId) || '').includes(q)
            );
        }

        this.filteredCandidates = temp;
    }

    private isRejected(status: string | undefined): boolean {
        const s = (status || '').toLowerCase();
        return s.includes('reject') || s.includes('withdrawn') || s.includes('incomplete');
    }

    // Counts for Chips
    getAllCount(): number { return this.candidates.length; }
    getActiveCount(): number { return this.candidates.filter(c => !this.isRejected(c.status)).length; }
    getRejectedCount(): number { return this.candidates.filter(c => this.isRejected(c.status)).length; }
}
