import { Component, computed, inject, OnInit, signal, ViewChild } from '@angular/core';
import { FormControl, FormGroup, FormGroupDirective, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatTooltipModule } from '@angular/material/tooltip';
import { UtenteServices } from '../../services/utente-services';
import { AuthService } from '../../auth/auth-service';

@Component({
  imports: [MatCardModule, MatButtonModule, MatIconModule, MatInputModule, MatSelectModule,
            MatTooltipModule, ReactiveFormsModule],
  selector: 'app-utente-manager',
  styleUrl: './utente-manager.css',
  templateUrl: './utente-manager.html',
})
export class UtenteManager implements OnInit {
  private readonly utenteS = inject(UtenteServices);
  private readonly auth = inject(AuthService);

  msg = signal("");
  editUser = signal<string | null>(null);     // user being edited (null = new one)
  @ViewChild(FormGroupDirective) formDir?: FormGroupDirective;

  // the logged admin: cannot delete himself or change his own role
  me = computed(() => this.auth.grant().userName);
  isMe = (userName: string) => userName === this.me();

  utenti = computed(() =>
    [...this.utenteS.utenti()].sort((a, b) => a.userName.localeCompare(b.userName))
  );

  utForm = new FormGroup({
    userName: new FormControl<string>("", { nonNullable: true, validators: Validators.required }),
    pwd: new FormControl<string>("", { nonNullable: true, validators: Validators.required }),
    email: new FormControl<string>("", { nonNullable: true, validators: Validators.email }),
    role: new FormControl<string>("USER", { nonNullable: true, validators: Validators.required })
  });

  ngOnInit(): void {
    this.utenteS.list();
  }

  onSubmit() {
    this.msg.set("");
    const v = this.utForm.getRawValue();     // getRawValue: includes disabled fields
    if (this.editUser() == null) {
      this.utenteS.create({ userName: v.userName.trim(), pwd: v.pwd, email: v.email, role: v.role })
        .subscribe({
          next: () => { this.utenteS.list(); this.annulla(); },
          error: (r: any) => this.msg.set(r.error?.msg ?? 'errore')
        });
    } else {
      this.utenteS.update({
        userName: v.userName,
        email: v.email,
        // own role cannot be changed (send nothing: the backend keeps it)
        role: this.isMe(v.userName) ? undefined : v.role,
        // empty password = keep the current one
        pwd: v.pwd ? v.pwd : undefined
      }).subscribe({
        next: () => this.annulla(),
        error: (r: any) => this.msg.set(r.error?.msg ?? 'errore')
      });
    }
  }

  modifica(ut: any) {
    this.msg.set("");
    this.editUser.set(ut.userName);
    this.utForm.setValue({ userName: ut.userName, pwd: "", email: ut.email ?? "", role: ut.role });
    this.utForm.controls.userName.disable();          // primary key: not editable
    this.utForm.controls.pwd.clearValidators();       // password optional when editing
    this.utForm.controls.pwd.updateValueAndValidity();
    if (this.isMe(ut.userName)) this.utForm.controls.role.disable();
    else this.utForm.controls.role.enable();
  }

  annulla() {
    this.editUser.set(null);
    this.utForm.controls.userName.enable();
    this.utForm.controls.role.enable();
    this.utForm.controls.pwd.setValidators(Validators.required);
    this.formDir?.resetForm({ userName: "", pwd: "", email: "", role: "USER" });
  }

  elimina(ut: any) {
    if (this.isMe(ut.userName)) return;          // never delete yourself
    if (!confirm("Eliminare l'utente " + ut.userName + "?")) return;
    this.msg.set("");
    this.utenteS.delete(ut.userName).subscribe({
      next: () => { if (this.editUser() === ut.userName) this.annulla(); },
      error: (r: any) => this.msg.set(r.error?.msg ?? 'errore')
    });
  }
}