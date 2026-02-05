import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  currentView: 'jobs' | 'candidates' = 'jobs'; // Only 2 main views
  searchQuery = ''; // Kept if needed for communication, but specific dashboards handle search now

  constructor() { }

  ngOnInit(): void {
  }

  setView(view: 'jobs' | 'candidates'): void {
    this.currentView = view;
  }

  getPageTitle(): string {
    switch (this.currentView) {
      case 'jobs': return 'AI Jobs';
      case 'candidates': return 'AI Candidates';
      default: return 'Recruiting Hub';
    }
  }
}
