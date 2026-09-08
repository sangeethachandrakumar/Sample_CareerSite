import { Routes } from '@angular/router';

export const routes: Routes = [
	{ path: '', pathMatch: 'full', redirectTo: 'jobs' },
	{
		path: 'jobs',
		loadChildren: () => import('./features/jobs/jobs.routes').then((m) => m.JOBS_ROUTES)
	},
	{
		path: 'parent-child',
		loadChildren: () =>
			import('./features/parent-demo/parent-demo.routes').then((m) => m.PARENT_DEMO_ROUTES)
	},
	{
		path: 'login',
		loadChildren: () => import('./features/login/login.routes').then((m) => m.LOGIN_ROUTES)
	},
	{
		path: 'register',
		loadChildren: () => import('./features/register/register.routes').then((m) => m.REGISTER_ROUTES)
	},
	{ path: '**', redirectTo: 'jobs' }
];
