import { Component, inject, OnInit, signal } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialog, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { SocioServices } from '../../services/socio-services';
import { MatFormField, MatLabel } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

@Component({
    imports: [MatButtonModule, MatIconModule, MatDialogModule, FormsModule, ReactiveFormsModule,
    MatFormField, MatLabel, MatInputModule],
  selector: 'app-socio-update',
  styleUrl: './socio-update.css',
  templateUrl: './socio-update.html',
})
export class SocioUpdate implements OnInit{
  
  private readonly data = inject(MAT_DIALOG_DATA);
  private readonly dialogRef = inject(MatDialogRef<SocioUpdate>);
  private readonly socioS = inject(SocioServices);
  private readonly dialog = inject(MatDialog);
  
  socio: any = signal<any>(null);
  msg: any = signal("");

  updateForm:FormGroup = new FormGroup({
    nome: new FormControl(null,Validators.required),
    cognome : new FormControl(null, Validators.required),
    codiceFiscale: new FormControl(null, Validators.required),
    email: new FormControl(null, [Validators.required, Validators.email])
  })

  constructor(){
    if (this.data){
      this.socio.set(this.data.socio);
    }
  }

  ngOnInit(): void {
   
    this.updateForm.patchValue({
      nome:this.socio().nome,
      cognome: this.socio().cognome,
      codiceFiscale: this.socio().codiceFiscale,
      email: this.socio().email
    })
  }

  onSubmit(){

    this.dialogRef.close();
  }
}
