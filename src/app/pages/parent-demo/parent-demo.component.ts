import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { CandidateSummaryChildComponent } from '../../components/candidate-summary-child/candidate-summary-child.component';

@Component({
  selector: 'app-parent-demo',
  standalone: true,
  imports: [CommonModule, CandidateSummaryChildComponent],
  templateUrl: './parent-demo.component.html',
  styleUrl: './parent-demo.component.scss'
})
export class ParentDemoComponent {
  protected readonly candidateName = signal('Taylor Morgan');
  protected readonly applicationsCount = signal(3);
  protected readonly statusMessage = signal('No review request sent yet.');

  protected addApplication(): void {
    this.applicationsCount.update((count) => count + 1);
    // 4.1.3 Status Messages: the count lives in the child card, which is not a live region.
    this.statusMessage.set(`Application added. ${this.applicationsCount()} applications submitted.`);
  }

  protected onReviewRequested(candidateName: string): void {
    this.statusMessage.set(`Review request sent for ${candidateName}.`);
  }
}
