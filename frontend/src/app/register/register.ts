import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormsModule, NgForm, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ApiService } from '../services/api.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule, FormsModule, CommonModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  private api = inject(ApiService);
  private router = inject(Router);

  fullName: string = '';
  email: string = '';
  password: string = '';
  role: string = '';
  errorMessage = signal<string>('');
  loading = signal<boolean>(false);

  submitForm(form: NgForm): void {
    if (form.invalid) {
      form.control.markAllAsTouched();
      return;
    }

    this.register();
  }

  register(): void {
    this.loading.set(true);
    this.errorMessage.set('');

    this.api
      .registerUser({
        fullName: this.fullName.trim(),
        email: this.email.trim(),
        password: this.password,
        role: this.role,
      })
      .subscribe({
        next: () => {
          this.loading.set(false);
          this.router.navigate(['/CollegeEvent']);
        },
        error: (err) => {
          this.loading.set(false);
          this.errorMessage.set(
            err?.error?.message ||
              'Registration failed. Please ensure the backend server is running.'
          );
        },
      });
  }
}
