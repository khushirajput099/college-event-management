import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ApiService } from '../services/api.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  private api = inject(ApiService);
  private router = inject(Router);
  email: string = '';
  password: string = '';
  errorMessage = signal<string>('');
  loading = signal<boolean>(false);
  login(): void {
    if (!this.email.trim() || !this.password) {
      this.errorMessage.set('Please enter email and password.');
      return;
    }
    this.loading.set(true);
    this.errorMessage.set('');

    this.api.login(this.email.trim(), this.password).subscribe({
      next: (user) => {
        this.loading.set(false);
        if(user.role === 'ORGANIZER'){
          this.router.navigate(['/organizer-dashboard']);
        }else{
        this.router.navigate(['/CollegeEvent']);
      }
    },

      error: (err) => {
        this.loading.set(false);
        if (err.status === 401) {
          this.errorMessage.set('Invalid email or password.');
        } else {
          this.errorMessage.set(
            'Unable to connect to server. Please make sure Spring Boot is running.'
          );
        }
      },
    });
  }
}
