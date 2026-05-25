import { Routes } from '@angular/router';
import { Portada } from './components/portada/portada';
import { Login } from './components/login/login';
import { Admin } from './components/admin/admin';
import { authGuard } from './services/auth-guard';

export const routes: Routes = [
    {path: 'login', component: Login},
    {path: 'admin', component: Admin, canActivate: [authGuard]},
    {path: 'portada', component: Portada, canActivate: [authGuard]},
    {path: '', redirectTo: 'portada', pathMatch: 'full'},
];
