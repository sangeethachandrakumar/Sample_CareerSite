import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-candidate-summary-child',
  standalone: true,
  templateUrl: './candidate-summary-child.component.html',
  styleUrl: './candidate-summary-child.component.scss'
})
export class CandidateSummaryChildComponent {
  @Input({ required: true }) candidateName = '';
  @Input({ required: true }) applicationsCount = 0;
  @Output() readonly requestReview = new EventEmitter<string>();

  protected notifyParent(): void {
    this.requestReview.emit(this.candidateName);
  }
}
