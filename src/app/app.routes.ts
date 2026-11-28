import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'personajes', pathMatch: 'full' },
  {
    path: 'personajes',
    loadComponent: () =>
      import('./pages/catalog-page/catalog-page.component').then((m) => m.CatalogPage),
    title: 'Catálogo · Xdice',
    data: { breadcrumb: 'Catálogo' },
  },
  {
    path: 'personajes/:id',
    loadComponent: () =>
      import('./pages/detail-page/detail-page.component').then((m) => m.DetailPage),
    title: 'Detalle · Xdice',
    data: {
      breadcrumb: 'Detalle',
      parent: { label: 'Catálogo', url: '/personajes' },
    },
  },
  {
    path: 'acerca',
    loadComponent: () =>
      import('./pages/about-page/about-page.component').then((m) => m.AboutPage),
    title: 'Acerca de · Xdice',
    data: { breadcrumb: 'Acerca de' },
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./pages/login-page/login-page.component').then((m) => m.LoginPage),
    title: 'Acceso · Xdice',
    data: { breadcrumb: 'Acceso' },
  },
  {
    path: 'gestion',
    canActivate: [authGuard],
    loadChildren: () =>
      import('./features/gestion/gestion.routes').then((m) => m.GESTION_ROUTES),
    data: { breadcrumb: 'Gestión' },
  },
  { path: '**', redirectTo: 'personajes' },
];