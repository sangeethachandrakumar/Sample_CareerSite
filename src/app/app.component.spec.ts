import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { AppComponent } from './app.component';

@Component({
  standalone: true,
  template: '<main id="main-content" tabindex="-1"><h1>Stub page</h1></main>'
})
class StubPageComponent {}

/** Lets pending setTimeout callbacks (used for focus management) run. */
const flushTimers = () => new Promise<void>((resolve) => setTimeout(resolve));

describe('AppComponent', () => {
  let fixture: ComponentFixture<AppComponent>;
  let element: HTMLElement;
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent],
      providers: [
        provideRouter([
          { path: 'jobs', component: StubPageComponent },
          { path: 'login', component: StubPageComponent }
        ])
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(AppComponent);
    element = fixture.nativeElement as HTMLElement;
    router = TestBed.inject(Router);
    // Attach to the document so focus() and document.getElementById work.
    document.body.appendChild(element);
    fixture.detectChanges();
  });

  afterEach(() => element.remove());

  const navigate = async (url: string) => {
    await fixture.ngZone!.run(() => router.navigateByUrl(url));
    fixture.detectChanges();
    await flushTimers();
  };

  it('should create the app', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render the site title in the header', () => {
    expect(element.querySelector('.site-header__title')?.textContent).toContain('Federal Careers');
  });

  it('should render a labelled primary navigation', () => {
    const nav = element.querySelector('nav');
    expect(nav?.getAttribute('aria-label')).toBe('Primary');
    expect(nav?.querySelectorAll('a').length).toBe(4);
  });

  describe('skip link', () => {
    it('should be the first focusable element and target the main content', () => {
      const first = element.querySelector('a');
      expect(first?.classList).toContain('usa-skipnav');
      expect(first?.getAttribute('href')).toBe('#main-content');
    });

    it('should move focus to <main> without navigating away', async () => {
      await navigate('/jobs');
      const skipLink = element.querySelector<HTMLAnchorElement>('.usa-skipnav')!;
      const click = new MouseEvent('click', { bubbles: true, cancelable: true });

      skipLink.dispatchEvent(click);

      // preventDefault stops <base href="/"> from turning "#main-content" into a page reload.
      expect(click.defaultPrevented).toBeTrue();
      expect(document.activeElement?.id).toBe('main-content');
    });
  });

  it('should mark only the active nav link with aria-current="page"', async () => {
    await navigate('/login');

    const links = Array.from(element.querySelectorAll<HTMLAnchorElement>('nav a'));
    const current = links.filter((link) => link.getAttribute('aria-current') === 'page');

    expect(current.length).toBe(1);
    expect(current[0].textContent?.trim()).toBe('Sign in');
  });

  it('should move focus to <main> after a client-side navigation', async () => {
    await navigate('/jobs'); // initial navigation: focus is left alone
    expect(document.activeElement?.id).not.toBe('main-content');

    await navigate('/login');

    expect(document.activeElement?.id).toBe('main-content');
  });
});
