import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home.component').then((m) => m.HomeComponent),
    title: 'Even Cargo — Making the Gig Economy Work for Women',
  },
  {
    path: 'impact',
    loadComponent: () => import('./pages/impact/impact.component').then((m) => m.ImpactComponent),
    title: 'Our Impact — Even Cargo',
  },
  { path: '**', redirectTo: '' },
];
