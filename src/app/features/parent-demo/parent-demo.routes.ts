import { Routes } from '@angular/router';

export const PARENT_DEMO_ROUTES: Routes = [
  {
    path: '',
    title: 'Parent Child Demo | Career Site',
    loadComponent: () =>
      import('../../pages/parent-demo/parent-demo.component').then((m) => m.ParentDemoComponent)
  }
];
