import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'phones',
    pathMatch: 'full'
  },
  {
    path: 'phones',
    loadComponent: () =>
      import('./features/plp/plp.component').then(m => m.PlpComponent),
    title: 'Phone Store - Productos'
  },
  {
    path: 'phones/:id',
    loadComponent: () =>
      import('./features/pdp/pdp.component').then(m => m.PdpComponent),
    title: 'Phone Store - Detalle'
  },
  {
    path: '**',
    redirectTo: 'phones'
  }
];
