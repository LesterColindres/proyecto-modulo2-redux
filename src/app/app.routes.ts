import { Routes } from '@angular/router';
import { PadreComponent } from './padre/padre';

export const routes: Routes = [
  { path: '', redirectTo: '/inicio', pathMatch: 'full' },
  { path: 'inicio', component: PadreComponent }
];