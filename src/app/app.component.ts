import { Component, DestroyRef, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { filter, skip } from 'rxjs';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  protected readonly title = 'Federal Careers';

  constructor() {
    // WCAG 2.4.3 / 2.4.8: after a client-side navigation, move focus to the new page's main
    // content so keyboard and screen reader users start at the top of the new page, not on the
    // nav link they used. The first navigation (initial page load) is skipped.
    inject(Router)
      .events.pipe(
        filter((event) => event instanceof NavigationEnd),
        skip(1),
        takeUntilDestroyed(inject(DestroyRef))
      )
      .subscribe(() => setTimeout(() => this.focusMain()));
  }

  protected skipToMain(event: Event): void {
    event.preventDefault();
    this.focusMain();
  }

  private focusMain(): void {
    const main = document.getElementById('main-content');
    if (!main) {
      return;
    }
    main.focus();
    main.scrollIntoView();
  }
}
