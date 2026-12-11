import { Injectable, signal } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

export interface UserSession {
  id: number;
  fullName: string;
  email: string;
  role: string;
}
export interface EventRegistration {
  id?: number;
  eventId: number;
  eventName: string;
  eventDate: string;
  venue: string;
  studentEmail: string;
  image?: string;
}
export interface CollegeEventData {
  id?: number;
  name: string;
  category: string;
  date: string;
  time: string;
  venue: string;
  image: string;
}
@Injectable({ providedIn: 'root' })
export class ApiService {
  private readonly baseUrl = 'http://localhost:8080/api';
  private readonly userStorageKey = 'currentUser';
  currentUser = signal<UserSession | null>(this.loadStoredUser());
  constructor(private http: HttpClient) {}
  private loadStoredUser(): UserSession | null {
    try {
      const raw = localStorage.getItem(this.userStorageKey);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }
  getActiveEmail(): string {
    return this.currentUser()?.email || 'guest@college.edu';
  }
  login(email: string, password: string): Observable<UserSession> {
    return this.http
      .post<UserSession>(`${this.baseUrl}/auth/login`, { email, password })
      .pipe(
        tap((user) => {
          localStorage.setItem(this.userStorageKey, JSON.stringify(user));
          this.currentUser.set(user);
        })
      );
  }
  registerUser(payload: {
    fullName: string;
    email: string;
    password: string;
    role: string;
  }): Observable<UserSession> {
    return this.http
      .post<UserSession>(`${this.baseUrl}/auth/register`, payload)
      .pipe(
        tap((user) => {
          localStorage.setItem(this.userStorageKey, JSON.stringify(user));
          this.currentUser.set(user);
        })
      );
  }
  logout(): void {
    localStorage.removeItem(this.userStorageKey);
    this.currentUser.set(null);
  }
  registerForEvent(registration: EventRegistration): Observable<EventRegistration> {
    return this.http.post<EventRegistration>(`${this.baseUrl}/registrations`, registration);
  }

  getRegistrations(studentEmail?: string): Observable<EventRegistration[]> {
    let params = new HttpParams();
    if (studentEmail) {
      params = params.set('studentEmail', studentEmail);
    }
    return this.http.get<EventRegistration[]>(`${this.baseUrl}/registrations`, { params });
  }

  cancelRegistration(id: number): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${this.baseUrl}/registrations/${id}`);
  }
  // Save new event
addEvent(event: CollegeEventData): Observable<CollegeEventData> {
  return this.http.post<CollegeEventData>(
    `${this.baseUrl}/events`,
    event
  );
}

// Get all events
getEvents(): Observable<CollegeEventData[]> {
  return this.http.get<CollegeEventData[]>(
    `${this.baseUrl}/events`
  );
}
}
