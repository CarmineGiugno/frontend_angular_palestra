import { Routes } from '@angular/router';
import { Dashboard } from './componenti/dashboard/dashboard';
import { Login } from './componenti/login/login';
import { Register } from './componenti/register/register';
import { ListSocio } from './componenti/list-socio/list-socio';
import { Attivita } from './componenti/attivita/attivita';
import { UtenteManager } from './componenti/utente-manager/utente-manager';
import { adminGuard } from './auth/admin-guard';

export const routes: Routes = [
    {path:'', redirectTo:'dash', pathMatch:'full'},
    {path:'dash', component:Dashboard , children:[
        {path:'', redirectTo:'listSocio', pathMatch:'full'},
        {path:'listSocio', component:ListSocio},
        {path:'attivita', component:Attivita , canActivate:[adminGuard]},
        {path:'utenteManager', component:UtenteManager, canActivate: [adminGuard]}
    ]},
    {path: 'login', component:Login},
    {path: 'register', component:Register}
];
