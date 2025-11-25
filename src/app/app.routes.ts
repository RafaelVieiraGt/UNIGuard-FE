import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { RegistrarRostoComponent } from './pages/registrar-rosto/registrar-rosto.component';
import { LoginComponent } from './pages/login/login.component';

export const routes: Routes = [

    { path: '', redirectTo: '/home', pathMatch: 'full' },

    { path: 'home', component: HomeComponent },
    { path: 'login', component: LoginComponent },
    { path: 'cadastrar-rosto', component: RegistrarRostoComponent },
];
