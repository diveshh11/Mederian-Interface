import { Routes } from '@angular/router';
import { destinations } from './core/navigation';

export const routes: Routes = [
  {
    path: 'legacy/filter-dashboard',
    title: 'Element explorer',
    loadComponent: () => import('./features/FilterDashboard/filter-dashboard/filter-dashboard.component')
      .then(m => m.FilterDashboardComponent)
  },
  {
    path: '',
    loadComponent: () => import('./layout/main-layout/main-layout.component').then(m => m.MainLayoutComponent),
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
      {
        path: 'dashboard',
        title: 'Home | Finance Vision',
        loadComponent: () => import('./features/dashboard/dashboard.component').then(m => m.DashboardComponent)
      },
      ...Object.entries(destinations).map(([path, heading]) => ({
        path,
        title: heading + ' | Finance Vision',
        data: { heading },
        loadComponent: () => import('./features/destination/destination.component').then(m => m.DestinationComponent)
      })),
      { path: '**', redirectTo: 'dashboard' }
    ]
  }
];
