import { Routes } from '@angular/router';
import { Login } from './login/login';
import { CollegeEvent } from './college-event/college-event';
import { Register } from './register/register';
import { Home } from './home/home';
import { AboutUs } from './about-us/about-us';
import { MyTickets } from './my-tickets/my-tickets';
import { Calender } from './calender/calender';
import { OrganizerDashboard } from './organizer-dashboard/organizer-dashboard';

export const routes: Routes = [
  { path: '', redirectTo: 'Home', pathMatch: 'full' },
  { path: 'Home', component: Home },
  { path: 'CollegeEvent', component: CollegeEvent },
  { path: 'Login', component: Login },
  { path: 'Register', component: Register },
  { path: 'MyTickets', component: MyTickets },
  { path: 'AboutUs', component: AboutUs },
  { path: 'Calender', component: Calender},
  { path: 'organizer-dashboard', component: OrganizerDashboard },
  { path: '**', redirectTo: 'Home' },
];
