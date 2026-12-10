import { CommonModule } from '@angular/common';
import { Component, ElementRef, signal, viewChild } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

interface FieldIssue {
  fieldId: string;
  message: string;
}

@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login-page.component.html',
  styleUrl: './login-page.component.scss'
})
export class LoginPageComponent {
  protected readonly loginForm;

  /** Snapshot taken on submit (form controls are not signals, so a computed would go stale). */
  protected readonly errorSummary = signal<FieldIssue[]>([]);

  private readonly errorSummaryRef = viewChild<ElementRef<HTMLElement>>('errorSummaryBox');

  private collectIssues(): FieldIssue[] {
    const issues: FieldIssue[] = [];
    const emailError = this.getEmailError();
    const passwordError = this.getPasswordError();

    if (emailError) {
      issues.push({ fieldId: 'email', message: emailError });
    }
    if (passwordError) {
      issues.push({ fieldId: 'password', message: passwordError });
    }

    return issues;
  }

  constructor(private readonly formBuilder: FormBuilder) {
    this.loginForm = this.formBuilder.nonNullable.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(8)]],
      rememberMe: [false]
    });
  }

  protected submit(): void {
    this.loginForm.markAllAsTouched();
    this.errorSummary.set(this.collectIssues());

    if (this.loginForm.invalid) {
      setTimeout(() => this.errorSummaryRef()?.nativeElement.focus());
      return;
    }

    // Replace with API integration once backend auth is available.
    console.log('Login payload', this.loginForm.getRawValue());
  }

  protected focusField(event: Event, fieldId: string): void {
    // Handled in script because <base href="/"> would turn "#id" into a full page reload.
    event.preventDefault();
    document.getElementById(fieldId)?.focus();
  }

  protected hasControlError(controlName: 'email' | 'password', errorName: string): boolean {
    const control = this.loginForm.controls[controlName];
    return control.touched && control.hasError(errorName);
  }

  protected getEmailError(): string | null {
    if (this.hasControlError('email', 'required')) {
      return 'Enter your email address.';
    }

    if (this.hasControlError('email', 'email')) {
      return 'Enter an email address in the correct format, like name@example.com.';
    }

    return null;
  }

  protected getPasswordError(): string | null {
    if (this.hasControlError('password', 'required')) {
      return 'Enter your password.';
    }

    if (this.hasControlError('password', 'minlength')) {
      return 'Password must be at least 8 characters.';
    }

    return null;
  }
}
