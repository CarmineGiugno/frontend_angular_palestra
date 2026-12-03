import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { CertificatoServices } from '../../services/certificato-services';

@Component({
  imports: [MatButtonModule, MatIconModule, MatDialogModule, ReactiveFormsModule,
            MatInputModule, MatButtonToggleModule],
  selector: 'app-certificato-update',
  styleUrl: './certificato-update.css',
  templateUrl: './certificato-update.html',
})
export class CertificatoUpdate {
  private readonly data = inject(MAT_DIALOG_DATA);
  private readonly dialogRef = inject(MatDialogRef<CertificatoUpdate>);
  private readonly certS = inject(CertificatoServices);

  socio = this.data.socio;
  msg = signal("");

  certForm = new FormGroup({
    dataCertificato: new FormControl<string | null>(this.socio.certificato?.dataCertificato ?? null,
                                                    Validators.required),
    tipo: new FormControl<boolean>(this.socio.certificato?.tipo === 'agonistico', { nonNullable: true })
  });

  onSubmit() {
    this.msg.set("");
    this.certS.update({
      socioID: this.socio.id,
      dataCertificato: this.certForm.value.dataCertificato!,   // "yyyy-MM-dd" -> LocalDate
      tipo: this.certForm.value.tipo!
    }).subscribe({
      next: () => this.dialogRef.close('ok'),
      error: (r: any) => this.msg.set(r.error?.msg ?? 'errore')
    });
  }
}
