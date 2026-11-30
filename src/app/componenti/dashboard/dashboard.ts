import { Component, inject } from '@angular/core';
import { MatListModule } from '@angular/material/list';
import { MatSidenavModule } from '@angular/material/sidenav';
import { RouterLink, RouterOutlet, RouterLinkActive, Router } from '@angular/router';
import {MatIconModule} from '@angular/material/icon';
import {MatButtonModule} from '@angular/material/button';
import {MatToolbarModule} from '@angular/material/toolbar';
import { AuthService } from '../../auth/auth-service';

@Component({
  imports: [MatSidenavModule, MatListModule, RouterLink, RouterOutlet, RouterLinkActive, 
    MatIconModule, MatButtonModule, MatToolbarModule],
  selector: 'app-dashboard',
  styleUrl: './dashboard.css',
  templateUrl: './dashboard.html',
})
export class Dashboard {
  public readonly auth:AuthService = inject(AuthService);
  private readonly routing:Router = inject(Router);


  logout(){
    this.auth.resetAll();
    this.routing.navigate(['login']);
  }
}
