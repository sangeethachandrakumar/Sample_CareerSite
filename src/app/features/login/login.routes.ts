import { Routes } from '@angular/router';

export const LOGIN_ROUTES: Routes = [
  {
    path: '',
    title: 'Sign In | Career Site',
    loadComponent: () => import('../../pages/login-page.component').then((m) => m.LoginPageComponent)
  }
];
