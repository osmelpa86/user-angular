import {Routes} from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
  {
    path: '',
    children: [
      {
        path: 'login',
        loadComponent: () =>
          import(
            './components/login/login'
            ).then(login => login.Login),
      },
    ],
  },
  {
    path: '',
    loadComponent: () => import('./components/layout/container/container').then(c => c.Container),
    children: [
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
      },
      {
        path: 'dashboard',
        loadComponent: () => import('./components/dashaboard/dashaboard').then(d => d.Dashaboard)
      },
      {
        path: 'users',
        loadComponent: () => import('./components/users/list/list').then(l => l.List)
      },
      {
        path: 'users/new',
        loadComponent: () => import('./components/users/manage/manage').then(m => m.Manage)
      },
      {
        path: 'users/:id/edit',
        loadComponent: () => import('./components/users/manage/manage').then(m => m.Manage)
      },
      {
        path: 'users/:id/detail',
        loadComponent: () => import('./components/users/details/details').then(d => d.Details)
      }
    ]
  },
  {
    path: '**',
    redirectTo: 'users',
  }
];
