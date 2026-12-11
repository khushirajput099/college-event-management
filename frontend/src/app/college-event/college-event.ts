import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ALL_EVENTS, CollegeEventItem } from '../data/events.data';
import { ApiService } from '../services/api.service';

@Component({
  selector: 'app-college-event',
  imports: [CommonModule],
  templateUrl: './college-event.html',
  styleUrl: './college-event.css',
})
export class CollegeEvent implements OnInit {
  private route = inject(ActivatedRoute);
  private api = inject(ApiService);

  allEvents: CollegeEventItem[] = ALL_EVENTS;
  events = signal<CollegeEventItem[]>([...ALL_EVENTS]);
  selectedCategory = signal<string>('ALL');
  registeredIds = signal<Set<number>>(new Set());
  registeringId = signal<number | null>(null);
  statusMessage = signal<{ type: 'success' | 'error'; text: string } | null>(null);

  ngOnInit(): void {
    this.route.queryParams.subscribe((params) => {
      const category = params['category'];
      if (category) {
        this.filterEvents(category);
      } else {
        this.filterEvents('ALL');
      }
    });

    this.loadBackendEvents();
    this.loadRegisteredEvents();
  }

  private normalize(value: string): string {
    const cleaned = value.trim().toUpperCase().replace(/\s+/g, '');
    return cleaned === 'PROGRAMMING' ? 'PROGRAMMINGEVENTS' : cleaned;
  }

  private formatTimeToAmPm(timeStr: string): string {
    if (!timeStr || !timeStr.trim()) {
      return '';
    }
    const trimmed = timeStr.trim();
    if (/am|pm/i.test(trimmed)) {
      return trimmed;
    }
    const parts = trimmed.split(':');
    const hour = Number(parts[0]);
    const minute = parts[1] ?? '00';
    if (Number.isNaN(hour)) {
      return trimmed;
    }
    const period = hour >= 12 ? 'PM' : 'AM';
    const hour12 = String(hour % 12 || 12).padStart(2, '0');
    return `${hour12}:${minute.padStart(2, '0')} ${period}`;
  }

  private loadBackendEvents(): void {
    this.api.getEvents().subscribe({
      next: (dbEvents) => {
        const mapped: CollegeEventItem[] = dbEvents.map((e, idx) => ({
          id: e.id ?? 1000 + idx,
          name: e.name,
          category: e.category,
          date: e.date,
          time: this.formatTimeToAmPm(e.time || ''),
          venue: e.venue,
          image: e.image && e.image.trim() ? e.image : '/arijitSingh.webp',
        }));

        this.allEvents = [...mapped, ...ALL_EVENTS];
        this.filterEvents(this.selectedCategory());
      },
      error: () => {
        // Keep static catalog if backend is unavailable
      },
    });
  }

  filterEvents(category: string): void {
    const target = this.normalize(category);
    this.selectedCategory.set(category);

    if (target === 'ALL') {
      this.events.set([...this.allEvents]);
    } else {
      this.events.set(
        this.allEvents.filter((event) => this.normalize(event.category) === target)
      );
    }
  }

  isCategoryActive(category: string): boolean {
    return this.normalize(this.selectedCategory()) === this.normalize(category);
  }

  isRegistered(eventId: number): boolean {
    return this.registeredIds().has(eventId);
  }

  private loadRegisteredEvents(): void {
    const email = this.api.getActiveEmail();
    this.api.getRegistrations(email).subscribe({
      next: (regs) => {
        this.registeredIds.set(new Set(regs.map((r) => r.eventId)));
      },
      error: () => {
        // Backend may not be running yet; keep UI interactive
      },
    });
  }

  registerEvent(event: CollegeEventItem): void {
    if (this.isRegistered(event.id) || this.registeringId() === event.id) {
      return;
    }

    this.registeringId.set(event.id);
    this.statusMessage.set(null);

    const payload = {
      eventId: event.id,
      eventName: event.name,
      eventDate: event.date,
      venue: event.venue,
      studentEmail: this.api.getActiveEmail(),
      image: event.image,
    };

    this.api.registerForEvent(payload).subscribe({
      next: () => {
        const updated = new Set(this.registeredIds());
        updated.add(event.id);
        this.registeredIds.set(updated);
        this.registeringId.set(null);
        this.statusMessage.set({
          type: 'success',
          text: `Successfully registered for "${event.name}"! Saved to My Registration.`,
        });
      },
      error: (err) => {
        this.registeringId.set(null);
        if (err.status === 409) {
          const updated = new Set(this.registeredIds());
          updated.add(event.id);
          this.registeredIds.set(updated);
          this.statusMessage.set({
            type: 'error',
            text: `You are already registered for "${event.name}".`,
          });
        } else {
          this.statusMessage.set({
            type: 'error',
            text: 'Could not reach the backend server (http://localhost:8080). Please make sure Spring Boot is running.',
          });
        }
      },
    });
  }
}
