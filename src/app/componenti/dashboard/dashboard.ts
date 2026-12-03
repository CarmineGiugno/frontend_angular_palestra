import { Component, inject } from '@angular/core';
import { MatListModule } from '@angular/material/list';
import { MatSidenavModule } from '@angular/material/sidenav';
import { RouterLink, RouterOutlet, RouterLinkActive, Router } from '@angular/router';
import {MatIconModule} from '@angular/material/icon';
import {MatButtonModule} from '@angular/material/button';
import {MatToolbarModule} from '@angular/material/toolbar';
import { AuthService } from '../../auth/auth-service';
import { UtilitiesServices } from '../../services/utilities-services';
import { Login } from '../../dialogs/login/login';
import {MatTooltipModule} from '@angular/material/tooltip';

@Component({
  imports: [MatSidenavModule, MatListModule, RouterLink, RouterOutlet, RouterLinkActive, 
    MatIconModule, MatButtonModule, MatToolbarModule, MatTooltipModule],
  selector: 'app-dashboard',
  styleUrl: './dashboard.css',
  templateUrl: './dashboard.html',
})
export class Dashboard {
  public readonly auth:AuthService = inject(AuthService);
  private readonly routing:Router = inject(Router);
  private readonly util:UtilitiesServices = inject(UtilitiesServices);

  login(){
    this.util.openDialog(Login, {}, {
      width: '500px',
      disableClose: false
    });
  }

  logout(){
    this.auth.resetAll();
    this.routing.navigate(['dash']);
  }
}
