import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ApiService, CollegeEventData } from '../services/api.service';
@Component({
  selector: 'app-organizer-dashboard',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './organizer-dashboard.html',
  styleUrl: './organizer-dashboard.css',
})
export class OrganizerDashboard {
  eventName: string = '';
  category: string = '';
  eventDate: string = '';
  eventTime: string = '';
  venue: string = '';
  image: string = '';

  constructor(private apiService: ApiService) {}

  addEvent(): void {
    const event: CollegeEventData = {
      name: this.eventName.trim(),
      category: this.category,
      date: this.eventDate,
      time: this.eventTime,
      venue: this.venue.trim(),
      image: this.image.trim() || '/arijitSingh.webp',
    };

    this.apiService.addEvent(event).subscribe({
      next: () => {
        alert('Event added successfully!');

        this.eventName = '';
        this.category = '';
        this.eventDate = '';
        this.eventTime = '';
        this.venue = '';
        this.image = '';
      },
      error: (error) => {
        console.error('Error:', error);
        alert('Event could not be added. Please check backend.');
      },
    });
  }
}
