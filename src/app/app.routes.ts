import { Routes } from '@angular/router';
import { PageHome } from './pages/page-home/page-home';
import { PageResume } from './pages/page-resume/page-resume';

export const routes: Routes = [
    {path: 'home', component: PageHome},
    {path: '', redirectTo: 'home', pathMatch: 'full'},
    {path: 'resume', component:PageResume}
];
