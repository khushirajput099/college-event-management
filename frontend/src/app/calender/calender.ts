import { Component } from '@angular/core';
import { ALL_EVENTS, CollegeEventItem } from '../data/events.data';
@Component({
  selector: 'app-calender',
  imports: [],
  templateUrl: './calender.html',
  styleUrl: './calender.css',
})
export class Calender {
events: CollegeEventItem[] = ALL_EVENTS;
  currentDate = new Date();
  calendarDays: (number | null)[] = [];

  weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  selectedDate: number | null = null;

  constructor() {
    this.generateCalendar();
  }

  get monthYear(): string {
    return this.currentDate.toLocaleString('en-US', {
      month: 'long',
      year: 'numeric'
    });
  }

  generateCalendar(): void {
    const year = this.currentDate.getFullYear();
    const month = this.currentDate.getMonth();

    const firstDay = new Date(year, month, 1).getDay();
    const totalDays = new Date(year, month + 1, 0).getDate();

    this.calendarDays = [];

    for (let i = 0; i < firstDay; i++) {
      this.calendarDays.push(null);
    }

    for (let day = 1; day <= totalDays; day++) {
      this.calendarDays.push(day);
    }
  }

  previousMonth(): void {
    this.currentDate = new Date(
      this.currentDate.getFullYear(),
      this.currentDate.getMonth() - 1,
      1
    );
    this.selectedDate = null;
    this.generateCalendar();
  }

  nextMonth(): void {
    this.currentDate = new Date(
      this.currentDate.getFullYear(),
      this.currentDate.getMonth() + 1,
      1
    );
    this.selectedDate = null;
    this.generateCalendar();
  }

  selectDate(day: number | null): void {
    if (day !== null) {
      this.selectedDate = day;
    }
  }

  hasEvent(day: number): boolean {
  return this.events.some(event => {
    const date = new Date(event.date);

    //logic
    return date.getDate() === day &&
      date.getMonth() === this.currentDate.getMonth() &&
      date.getFullYear() === this.currentDate.getFullYear();
  });
}

getSelectedEvents(): CollegeEventItem[] {
  return this.events.filter(event => {
    const date = new Date(event.date);

    return date.getDate() === this.selectedDate &&
      date.getMonth() === this.currentDate.getMonth() &&
      date.getFullYear() === this.currentDate.getFullYear();
  });
}
}


