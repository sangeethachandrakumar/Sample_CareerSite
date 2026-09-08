import { Routes } from '@angular/router';

export const REGISTER_ROUTES: Routes = [
  {
    path: '',
    title: 'Register | Career Site',
    loadComponent: () => import('../../pages/register-page.component').then((m) => m.RegisterPageComponent)
  }
];
