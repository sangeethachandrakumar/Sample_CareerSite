import { CommonModule } from '@angular/common';
import { Component, ElementRef, signal, viewChild } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

type FieldName = 'firstName' | 'lastName' | 'email' | 'password' | 'confirmPassword' | 'termsAccepted';

interface FieldIssue {
  fieldId: string;
  message: string;
}

/** DOM ids for each control, used by labels, aria-describedby and error summary links. */
const FIELD_IDS: Record<FieldName, string> = {
  firstName: 'first-name',
  lastName: 'last-name',
  email: 'register-email',
  password: 'register-password',
  confirmPassword: 'confirm-password',
  termsAccepted: 'terms-accepted'
};

/** Matches the hint shown to users: upper case, lower case, number and symbol. */
const PASSWORD_COMPLEXITY = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).*$/;

@Component({
  selector: 'app-register-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './register-page.component.html',
  styleUrl: './register-page.component.scss'
})
export class RegisterPageComponent {
  protected readonly fieldIds = FIELD_IDS;
  protected readonly registerForm;

  /** Snapshot taken on submit (form controls are not signals, so a computed would go stale). */
  protected readonly errorSummary = signal<FieldIssue[]>([]);

  /** 3.3.6 Error Prevention (All): users confirm their details before the account is created. */
  protected readonly step = signal<'edit' | 'review' | 'done'>('edit');

  private readonly errorSummaryRef = viewChild<ElementRef<HTMLElement>>('errorSummaryBox');
  private readonly reviewHeadingRef = viewChild<ElementRef<HTMLElement>>('reviewHeading');
  private readonly doneHeadingRef = viewChild<ElementRef<HTMLElement>>('doneHeading');

  constructor(private readonly formBuilder: FormBuilder) {
    this.registerForm = this.formBuilder.nonNullable.group({
      firstName: ['', [Validators.required, Validators.minLength(2)]],
      lastName: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(12), Validators.pattern(PASSWORD_COMPLEXITY)]],
      confirmPassword: ['', [Validators.required]],
      termsAccepted: [false, [Validators.requiredTrue]]
    });
  }

  /** First submit: validate, then show the review step instead of creating the account. */
  protected submit(): void {
    this.registerForm.markAllAsTouched();
    const issues = this.collectIssues();
    this.errorSummary.set(issues);

    if (issues.length) {
      setTimeout(() => this.errorSummaryRef()?.nativeElement.focus());
      return;
    }

    this.step.set('review');
    setTimeout(() => this.reviewHeadingRef()?.nativeElement.focus());
  }

  protected editDetails(): void {
    this.step.set('edit');
    setTimeout(() => document.getElementById(FIELD_IDS.firstName)?.focus());
  }

  protected confirmAndCreate(): void {
    // Replace with API integration once the backend is available.
    console.log('Registration payload', this.registerForm.getRawValue());
    this.step.set('done');
    setTimeout(() => this.doneHeadingRef()?.nativeElement.focus());
  }

  protected focusField(event: Event, fieldId: string): void {
    // Handled in script because <base href="/"> would turn "#id" into a full page reload.
    event.preventDefault();
    document.getElementById(fieldId)?.focus();
  }

  /** Error text for one field, or null. Shown inline and in the summary. */
  protected getError(field: FieldName): string | null {
    const control = this.registerForm.controls[field];
    if (!control.touched) {
      return null;
    }

    switch (field) {
      case 'firstName':
      case 'lastName': {
        const label = field === 'firstName' ? 'first name' : 'last name';
        if (control.hasError('required')) return `Enter your ${label}.`;
        if (control.hasError('minlength')) return `Your ${label} must be at least 2 characters.`;
        return null;
      }
      case 'email':
        if (control.hasError('required')) return 'Enter your email address.';
        if (control.hasError('email')) return 'Enter an email address in the correct format, like name@example.com.';
        return null;
      case 'password':
        if (control.hasError('required')) return 'Create a password.';
        if (control.hasError('minlength')) return 'Password must be at least 12 characters.';
        if (control.hasError('pattern')) {
          return 'Password must include an upper case letter, a lower case letter, a number and a symbol.';
        }
        return null;
      case 'confirmPassword':
        if (control.hasError('required')) return 'Re-enter your password to confirm it.';
        if (control.value !== this.registerForm.controls.password.value) {
          return 'Password and confirmation must match.';
        }
        return null;
      case 'termsAccepted':
        if (control.hasError('required')) return 'Select the box to accept the terms to continue.';
        return null;
    }
  }

  protected describedBy(field: FieldName, hintId?: string): string | null {
    const ids = [hintId, this.getError(field) ? `${FIELD_IDS[field]}-error` : undefined].filter(Boolean);
    return ids.length ? ids.join(' ') : null;
  }

  private collectIssues(): FieldIssue[] {
    return (Object.keys(FIELD_IDS) as FieldName[])
      .map((field) => ({ fieldId: FIELD_IDS[field], message: this.getError(field) }))
      .filter((issue): issue is FieldIssue => issue.message !== null);
  }
}
