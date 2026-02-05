import { Component, Input } from '@angular/core';
import { Summary } from '../../models/dashboard.model';

@Component({
  selector: 'app-summary-cards',
  templateUrl: './summary-cards.component.html',
  styleUrls: ['./summary-cards.component.scss']
})
export class SummaryCardsComponent {
  @Input() summary!: Summary;

  getScoreColor(score: number): string {
    if (score >= 70) return 'high-score';
    if (score >= 40) return 'medium-score';
    return 'low-score';
  }
}
