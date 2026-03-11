import { Routes } from '@angular/router';
import { JobsPageComponent } from './pages/jobs-page.component';
import { LoginPageComponent } from './pages/login-page.component';
import { ParentDemoComponent } from './pages/parent-demo/parent-demo.component';
import { RegisterPageComponent } from './pages/register-page.component';

export const routes: Routes = [
	{ path: '', pathMatch: 'full', redirectTo: 'jobs' },
	{ path: 'jobs', component: JobsPageComponent, title: 'Jobs | Career Site' },
	{ path: 'parent-child', component: ParentDemoComponent, title: 'Parent Child Demo | Career Site' },
	{ path: 'login', component: LoginPageComponent, title: 'Sign In | Career Site' },
	{ path: 'register', component: RegisterPageComponent, title: 'Register | Career Site' },
	{ path: '**', redirectTo: 'jobs' }
];
