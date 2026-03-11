import { CommonModule } from '@angular/common';
import { Component, computed, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-register-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './register-page.component.html',
  styleUrl: './register-page.component.scss'
})
export class RegisterPageComponent {
  protected readonly submitted = signal(false);
  protected readonly registerForm;

  protected readonly passwordMismatch = computed(() => {
    const { password, confirmPassword } = this.registerForm.getRawValue();
    return this.submitted() && password !== confirmPassword;
  });

  protected readonly errorSummary = computed(() => {
    if (!this.submitted()) {
      return [] as string[];
    }

    const messages: string[] = [];

    if (this.hasControlError('firstName', 'required')) {
      messages.push('First name is required.');
    }

    if (this.hasControlError('lastName', 'required')) {
      messages.push('Last name is required.');
    }

    if (this.hasControlError('email', 'required')) {
      messages.push('Email is required.');
    } else if (this.hasControlError('email', 'email')) {
      messages.push('Email must be valid.');
    }

    if (this.hasControlError('password', 'required')) {
      messages.push('Password is required.');
    } else if (this.hasControlError('password', 'minlength')) {
      messages.push('Password must be at least 12 characters.');
    }

    if (this.hasControlError('confirmPassword', 'required')) {
      messages.push('Please confirm your password.');
    }

    if (this.passwordMismatch()) {
      messages.push('Password and confirmation must match.');
    }

    if (this.hasControlError('termsAccepted', 'required')) {
      messages.push('You must accept the terms and conditions.');
    }

    return messages;
  });

  constructor(private readonly formBuilder: FormBuilder) {
    this.registerForm = this.formBuilder.nonNullable.group({
      firstName: ['', [Validators.required, Validators.minLength(2)]],
      lastName: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(12)]],
      confirmPassword: ['', [Validators.required]],
      termsAccepted: [false, [Validators.requiredTrue]]
    });
  }

  protected submit(): void {
    this.submitted.set(true);

    if (this.registerForm.invalid || this.passwordMismatch()) {
      this.registerForm.markAllAsTouched();
      return;
    }

    console.log('Registration payload', this.registerForm.getRawValue());
  }

  protected hasControlError(
    controlName: 'firstName' | 'lastName' | 'email' | 'password' | 'confirmPassword' | 'termsAccepted',
    errorName: string
  ): boolean {
    const control = this.registerForm.controls[controlName];
    return control.touched && control.hasError(errorName);
  }
}
