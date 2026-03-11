import { CommonModule } from '@angular/common';
import { Component, computed, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login-page.component.html',
  styleUrl: './login-page.component.scss'
})
export class LoginPageComponent {
  protected readonly submitted = signal(false);
  protected readonly loginForm;

  protected readonly errorSummary = computed(() => {
    if (!this.submitted()) {
      return [] as string[];
    }

    const messages: string[] = [];

    if (this.hasControlError('email', 'required')) {
      messages.push('Email is required.');
    } else if (this.hasControlError('email', 'email')) {
      messages.push('Email must be in a valid format.');
    }

    if (this.hasControlError('password', 'required')) {
      messages.push('Password is required.');
    } else if (this.hasControlError('password', 'minlength')) {
      messages.push('Password must be at least 8 characters.');
    }

    return messages;
  });

  constructor(private readonly formBuilder: FormBuilder) {
    this.loginForm = this.formBuilder.nonNullable.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(8)]],
      rememberMe: [false]
    });
  }

  protected submit(): void {
    this.submitted.set(true);

    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    // Replace with API integration once backend auth is available.
    console.log('Login payload', this.loginForm.getRawValue());
  }

  protected hasControlError(controlName: 'email' | 'password', errorName: string): boolean {
    const control = this.loginForm.controls[controlName];
    return control.touched && control.hasError(errorName);
  }

  protected getEmailError(): string | null {
    if (this.hasControlError('email', 'required')) {
      return 'Email is required.';
    }

    if (this.hasControlError('email', 'email')) {
      return 'Enter a valid email address.';
    }

    return null;
  }

  protected getPasswordError(): string | null {
    if (this.hasControlError('password', 'required')) {
      return 'Password is required.';
    }

    if (this.hasControlError('password', 'minlength')) {
      return 'Password must be at least 8 characters.';
    }

    return null;
  }
}
