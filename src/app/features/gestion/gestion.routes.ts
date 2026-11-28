import { Routes } from '@angular/router';

export const GESTION_ROUTES: Routes = [
  { path: '', redirectTo: 'nuevo', pathMatch: 'full' },
  {
    path: 'nuevo',
    loadComponent: () =>
      import('./new-character-page/new-character-page.component').then(
        (m) => m.NewCharacterPage,
      ),
    title: 'Nuevo personaje · Xdice',
    data: { breadcrumb: 'Nuevo personaje' },
  },
];