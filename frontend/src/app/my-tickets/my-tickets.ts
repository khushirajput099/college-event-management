import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ALL_EVENTS } from '../data/events.data';
import { ApiService, EventRegistration } from '../services/api.service';

@Component({
  selector: 'app-my-tickets',
  imports: [RouterLink],
  templateUrl: './my-tickets.html',
  styleUrl: './my-tickets.css',
})
export class MyTickets implements OnInit {
  private api = inject(ApiService);

  registrations = signal<EventRegistration[]>([]);
  loading = signal<boolean>(true);
  errorMessage = signal<string>('');
  activeEmail = signal<string>('');

  ngOnInit(): void {
    this.activeEmail.set(this.api.getActiveEmail());
    this.loadRegistrations();
  }

  loadRegistrations(): void {
    this.loading.set(true);
    this.errorMessage.set('');

    this.api.getRegistrations(this.activeEmail()).subscribe({
      next: (data) => {
        this.registrations.set(data);
        this.loading.set(false);
      },
      error: () => {
        this.loading.set(false);
        this.errorMessage.set(
          'Unable to connect to the backend server (http://localhost:8080). Please start Spring Boot to view saved registrations.'
        );
      },
    });
  }

  getEventImage(reg: EventRegistration): string {
    if (reg.image) {
      return reg.image;
    }
    const found = ALL_EVENTS.find((e) => e.id === reg.eventId);
    return found ? found.image : '/arijitSingh.webp';
  }

  cancelRegistration(reg: EventRegistration): void {
    if (!reg.id) {
      return;
    }
    this.api.cancelRegistration(reg.id).subscribe({
      next: () => {
        this.registrations.set(this.registrations().filter((r) => r.id !== reg.id));
      },
      error: () => {
        this.errorMessage.set('Failed to cancel registration. Please try again.');
      },
    });
  }
}
