import { Routes } from '@angular/router';
import { Login } from './components/pages/login/login/login';
import { Otp } from './components/pages/otp/otp/otp';
import { Parent } from './components/pages/parent /parent/parent';
import { Newhome } from './components/pages/Newhome/newhome/newhome';
import { Examplepipe } from './components/pages/pipeexample/examplepipe/examplepipe';


export const routes: Routes = [
    {
        path: "",
        redirectTo: "newhome",
        pathMatch: 'full'
    },
    {
        path: "newhome",
        component: Newhome
    },
    {
        path: "login",
        component: Login
    },
    {
        path: "otp",
        component: Otp
    },
    {
        path: 'home',
        loadComponent: () => import('./components/pages/home/home/home').then(m => m.Home)
    },
    {
        path: 'parent',
        loadComponent: () => import('./components/pages/parent /parent/parent').then(m => m.Parent)
    },
        {
        path: 'examplepipe',
        loadComponent: () => import('./components/pages/pipeexample/examplepipe/examplepipe').then(m => Examplepipe)
    }

];
