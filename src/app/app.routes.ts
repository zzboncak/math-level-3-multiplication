import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home';
import { PracticeComponent } from './components/practice/practice';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'practice/:set', component: PracticeComponent },
  { path: '**', redirectTo: '' }
];
