import { Routes } from '@angular/router';
import { authGuard } from './core/auth.guard';

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./features/login/login').then((m) => m.Login),
  },
  {
    path: '',
    loadComponent: () => import('./layout/shell/shell').then((m) => m.Shell),
    canActivate: [authGuard],
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
      {
        path: 'dashboard',
        loadComponent: () => import('./features/dashboard/dashboard').then((m) => m.Dashboard),
      },
      {
        path: 'students',
        loadComponent: () =>
          import('./features/students/students-list/students-list').then((m) => m.StudentsList),
      },
      {
        path: 'students/:id',
        loadComponent: () =>
          import('./features/students/student-detail/student-detail').then(
            (m) => m.StudentDetail,
          ),
      },
      {
        path: 'professionals',
        loadComponent: () =>
          import('./features/professionals/professionals-list/professionals-list').then(
            (m) => m.ProfessionalsList,
          ),
      },
      {
        path: 'professionals/:id',
        loadComponent: () =>
          import('./features/professionals/professional-detail/professional-detail').then(
            (m) => m.ProfessionalDetail,
          ),
      },
      {
        path: 'services',
        loadComponent: () =>
          import('./features/services/services-list/services-list').then((m) => m.ServicesList),
      },
      {
        path: 'finance',
        loadComponent: () => import('./features/finance/finance/finance').then((m) => m.Finance),
      },
      {
        path: 'programs',
        loadComponent: () =>
          import('./features/programs/programs/programs').then((m) => m.Programs),
      },
      {
        path: 'users',
        loadComponent: () => import('./features/users/users/users').then((m) => m.Users),
      },
      {
        path: 'reports',
        loadComponent: () => import('./features/reports/reports/reports').then((m) => m.Reports),
      },
    ],
  },
  { path: '**', redirectTo: 'dashboard' },
];
