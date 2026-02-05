import { Component, Input, OnChanges, ViewChild } from '@angular/core';
import { ChartConfiguration, ChartType } from 'chart.js';
import { BaseChartDirective } from 'ng2-charts';
import { TimelineData } from '../../models/dashboard.model';

@Component({
  selector: 'app-timeline-chart',
  templateUrl: './timeline-chart.component.html',
  styleUrls: ['./timeline-chart.component.scss']
})
export class TimelineChartComponent implements OnChanges {
  @Input() timelineData: TimelineData[] = [];
  @ViewChild(BaseChartDirective) chart?: BaseChartDirective;

  // Premium Gradients (Pre-defined for now, usually would be canvas gradients)
  private colors = [
    { border: '#667eea', background: 'rgba(102, 126, 234, 0.2)' },
    { border: '#764ba2', background: 'rgba(118, 75, 162, 0.2)' },
    { border: '#f093fb', background: 'rgba(240, 147, 251, 0.2)' },
    { border: '#f5576c', background: 'rgba(245, 87, 108, 0.2)' }
  ];

  public lineChartData: ChartConfiguration['data'] = {
    datasets: [],
    labels: []
  };

  public lineChartOptions: ChartConfiguration['options'] = {
    elements: {
      line: {
        tension: 0.4, // Smooth curves
        borderWidth: 3,
        fill: true
      },
      point: {
        radius: 4,
        hoverRadius: 6,
        backgroundColor: '#fff',
        borderWidth: 2
      }
    },
    scales: {
      x: {
        grid: {
          display: false
        },
        ticks: {
          font: { family: "'Inter', sans-serif" },
          color: '#7f8c8d'
        }
      },
      y: {
        grid: {
          color: '#f5f5f5'
        },
        ticks: {
          stepSize: 1,
          font: { family: "'Inter', sans-serif" },
          color: '#7f8c8d'
        },
        beginAtZero: true
      }
    },
    plugins: {
      legend: {
        display: true,
        position: 'top',
        align: 'end',
        labels: {
          usePointStyle: true,
          boxWidth: 8,
          font: { family: "'Inter', sans-serif", size: 12 }
        }
      },
      tooltip: {
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
        titleColor: '#2c3e50',
        bodyColor: '#2c3e50',
        borderColor: '#e0e6ed',
        borderWidth: 1,
        padding: 10,
        callbacks: {
          label: (context) => ` ${context.dataset.label}: ${context.parsed.y}`
        }
      }
    }
  };

  public lineChartType: ChartType = 'line';

  ngOnChanges(): void {
    if (this.timelineData && this.timelineData.length > 0) {
      this.updateChartData();
    }
  }

  private updateChartData(): void {
    // Unique dates and sorted
    const dates = [...new Set(this.timelineData.map(d => d.date))].sort();
    const statuses = [...new Set(this.timelineData.map(d => d.status))];

    this.lineChartData.labels = dates;

    this.lineChartData.datasets = statuses.map((status, index) => {
      const color = this.colors[index % this.colors.length];

      const data = dates.map(date => {
        const item = this.timelineData.find(d => d.date === date && d.status === status);
        return item ? item.count : 0;
      });

      return {
        data,
        label: status,
        backgroundColor: color.background,
        borderColor: color.border,
        pointBorderColor: color.border,
        pointHoverBackgroundColor: color.border,
        pointHoverBorderColor: '#fff',
        fill: true
      };
    });

    this.chart?.update();
  }
}
