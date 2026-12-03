import { Component, inject, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule, MatLabel } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatDialogClose, MatDialogContent, MatDialogRef, MatDialogTitle } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { UtenteServices } from '../../services/utente-services';
import { AuthService } from '../../auth/auth-service';

@Component({
  imports: [FormsModule, MatButtonModule, MatFormFieldModule, MatLabel, MatInputModule, MatIconModule,
    MatDialogTitle, MatDialogContent, MatDialogClose],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  msg = signal("");

  private readonly utenteS: UtenteServices = inject(UtenteServices);
  private readonly authServices: AuthService = inject(AuthService);
  private readonly routing: Router = inject(Router);
  private readonly dialogRef = inject(MatDialogRef<Login>);

  onSubmit(loginForm: NgForm) {
    this.utenteS.login({
      userName: loginForm.value.userName,
      password: loginForm.value.password
    }).subscribe({
      next: ((r: any) => {
        this.msg.set("");
                this.authServices.setAutentificated(loginForm.value.userName);
        if (r.role === 'ADMIN')
          this.authServices.setAdmin();
        else
          this.authServices.setUser();
        this.dialogRef.close();
      }),
      error: ((r: any) => {
        this.msg.set(r.error.msg);
      })
    })
  }

  newUtente() {
    this.dialogRef.close();
    this.routing.navigate(['register']);
  }
}