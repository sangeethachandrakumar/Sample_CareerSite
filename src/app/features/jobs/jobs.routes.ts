import { Routes } from '@angular/router';

export const JOBS_ROUTES: Routes = [
  {
    path: '',
    title: 'Jobs | Career Site',
    loadComponent: () => import('../../pages/jobs-page.component').then((m) => m.JobsPageComponent)
  }
];
