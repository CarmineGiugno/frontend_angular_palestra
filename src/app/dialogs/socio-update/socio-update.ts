import { Component, inject, OnInit, signal } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialog, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { SocioServices } from '../../services/socio-services';
import { MatFormField, MatLabel } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { email } from '@angular/forms/signals';
import { AuthService } from '../../auth/auth-service';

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
  mod:any;
 

  updateForm:FormGroup = new FormGroup({
    nome: new FormControl(null,Validators.required),
    cognome : new FormControl(null, Validators.required),
    codiceFiscale: new FormControl(null, Validators.required),
    email: new FormControl(null, [Validators.required, Validators.email])
  })

  constructor(){
    if (this.data){
      this.mod = this.data.mode;
      this.socio.set(this.data.socio);
    }
  }

  ngOnInit(): void {
 

    if (this.mod === 'U'){
      this.updateForm.patchValue({
        nome:this.socio().nome,
        cognome: this.socio().cognome,
        codiceFiscale: this.socio().codiceFiscale,
        email: this.socio().email
      })
 
    }
  }
  onSubmit(){
      if (this.mod === 'U') this.onUpdate();
      if (this.mod === 'C') this.onCreate();
  }
  onCreate(){
    this.msg.set("");
    this.socioS.create({
      nome: this.updateForm.value.nome,
      cognome:this.updateForm.value.cognome,
      codiceFiscale:this.updateForm.value.codiceFiscale,
      email:this.updateForm.value.email
    }).subscribe({
        next:((r:any) => {
          this.dialogRef.close();
        }),
        error:((r:any) => {
          this.msg.set(r.error.msg);
        })
      })


  }

  onUpdate(){
    this.msg.set("");
    const updateBody:any = {id:this.socio().id};
    if (this.updateForm.controls['nome'].dirty)
      updateBody.nome = this.updateForm.value.nome;
    if (this.updateForm.controls['cognome'].dirty)
      updateBody.cognome = this.updateForm.value.cognome;
    if (this.updateForm.controls['codiceFiscale'].dirty)
      updateBody.codiceFiscale = this.updateForm.value.codiceFiscale;
    if (this.updateForm.controls['email'].dirty)
      updateBody.email = this.updateForm.value.email;
    this.socioS.update(updateBody)
      .subscribe({
        next:((r:any) => {
          this.dialogRef.close();
        }),
        error:((r:any) => {
          this.msg.set(r.error.msg);
        })
      })

  }
}
