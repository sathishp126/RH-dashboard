import { Component, Input, OnChanges } from '@angular/core';
import { ChartConfiguration } from 'chart.js';
import { StatusCount } from '../../models/dashboard.model';

@Component({
  selector: 'app-status-pie-chart',
  templateUrl: './status-pie-chart.component.html',
  styleUrls: ['./status-pie-chart.component.scss']
})
export class StatusPieChartComponent implements OnChanges {
  @Input() statusCounts: StatusCount[] = [];

  // Premium Palette
  private colors = [
    '#A966BD', // Deep Lavender
    '#667eea', // Soft Blue
    '#17a2b8', // Teal
    '#f5576c', // Pink Red
    '#28a745', // Success Green
    '#ffc107', // Warning Yellow
    '#8B4BA2', // Darker Purple
    '#00f2fe', // Bright Cyan
    '#43e97b', // Mint
    '#fa709a'  // Rose
  ];

  public doughnutChartData: ChartConfiguration<'doughnut'>['data'] = {
    labels: [],
    datasets: [{
      data: [],
      backgroundColor: this.colors,
      hoverBackgroundColor: this.colors.map(c => this.adjustColor(c, -20)),
      borderWidth: 2,
      borderColor: '#ffffff',
      hoverBorderColor: '#ffffff',
      hoverBorderWidth: 4,
      offset: 4
    }]
  };

  public doughnutChartOptions: ChartConfiguration<'doughnut'>['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '65%', // Thinner ring
    plugins: {
      legend: {
        display: true,
        position: 'right', // Legend on right for cleaner look
        labels: {
          usePointStyle: true,
          pointStyle: 'circle',
          padding: 20,
          font: {
            size: 12,
            family: "'Inter', sans-serif"
          }
        }
      },
      tooltip: {
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
        titleColor: '#2c3e50',
        bodyColor: '#2c3e50',
        borderColor: '#e0e6ed',
        borderWidth: 1,
        padding: 12,
        boxPadding: 4,
        callbacks: {
          label: (context) => {
            const label = context.label || '';
            const value = context.parsed || 0;
            const total = context.dataset.data.reduce((a: number, b: number) => a + b, 0);
            const percentage = ((value / total) * 100).toFixed(1);
            return ` ${label}: ${value} (${percentage}%)`;
          }
        }
      }
    },
    animation: {
      animateScale: true,
      animateRotate: true
    }
  };

  ngOnChanges(): void {
    if (this.statusCounts && this.statusCounts.length > 0) {
      this.updateChartData();
    }
  }

  private updateChartData(): void {
    // Sort logic could go here if needed
    this.doughnutChartData.labels = this.statusCounts.map(sc => sc.status);
    this.doughnutChartData.datasets[0].data = this.statusCounts.map(sc => sc.count);
  }

  // Helper to darken/lighten color (simple version)
  private adjustColor(color: string, amount: number): string {
    return color; // Placeholder, real implementation requires hex parsing
  }
}
