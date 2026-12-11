import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home.page').then((m) => m.HomePage),
  },
  {
    path: 'about',
    loadComponent: () => import('./pages/about/about.page').then((m) => m.AboutPage),
  },
  {
    path: 'mangoes',
    loadComponent: () => import('./pages/mangoes/mangoes.page').then((m) => m.MangoesPage),
  },
  {
    path: 'orchards',
    loadComponent: () => import('./pages/orchards/orchards.page').then((m) => m.OrchardsPage),
  },
  {
    path: 'farming-practices',
    loadComponent: () =>
      import('./pages/farming-practices/farming-practices.page').then(
        (m) => m.FarmingPracticesPage,
      ),
  },
  {
    path: 'bulk-orders',
    loadComponent: () =>
      import('./pages/bulk-orders/bulk-orders.page').then((m) => m.BulkOrdersPage),
  },
  {
    path: 'contact',
    loadComponent: () => import('./pages/contact/contact.page').then((m) => m.ContactPage),
  },
  {
    path: '**',
    redirectTo: '',
  },
];
