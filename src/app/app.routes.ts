import { Routes } from '@angular/router';
import { Home } from './home/home';
import { DetailConferenceComponent } from './pages/detail-conference';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: Home },
  { path: 'conferences/:id', component: DetailConferenceComponent },
  { path: '**', redirectTo: 'home' },
];