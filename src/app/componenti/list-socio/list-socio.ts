import { Component, inject, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import {MatLabel, MatSelectModule} from '@angular/material/select';
import { FormsModule } from '@angular/forms';
import { SocioServices } from '../../services/socio-services';
import { AttivitaServices } from '../../services/attivita-services';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { UtilitiesServices } from '../../services/utilities-services';
import { SceltaUpdate } from '../../dialogs/scelta-update/scelta-update';
import { SocioUpdate } from '../../dialogs/socio-update/socio-update';
import {MatDividerModule} from '@angular/material/divider';
import { AuthService } from '../../auth/auth-service';

@Component({
  imports: [MatCardModule, MatButtonModule, MatLabel, MatFormFieldModule, MatSelectModule, 
    FormsModule, MatInputModule, MatIconModule, MatDividerModule ],
  selector: 'app-list-socio',
  styleUrl: './list-socio.css',
  templateUrl: './list-socio.html',
})
export class ListSocio implements OnInit{
  private readonly socioS = inject(SocioServices);
  private readonly attivitaS = inject(AttivitaServices);
  private readonly util = inject(UtilitiesServices);
  private readonly auth   = inject(AuthService);
  
  nome:any = null;
  cognome:any = null;
  attivita:any = null;

  ngOnInit(): void {
    this.socioS.list();
    this.attivitaS.list();
  }

  get attivitaList() {
    return this.attivitaS.attivita();
  }
  get socioList() {
    return this.socioS.socio();
  }
  search(){
    console.log("nome:" + this.nome + " cognome:" + this.cognome + " attivita:" + this.attivita)
    this.socioS.list(this.nome, this.cognome, this.attivita);
  }

  onSocioSelected(row:any){
    if (this.auth.isLogged()){
      console.log(row);
      let dialogRef = this.util.openDialog(SceltaUpdate, null, {
        width: '400px',
        maxWidth: '90vw',
        height: 'auto',
        maxHeight: '100vw'
      });
      dialogRef.afterClosed()
        .subscribe(r => {
          console.log(r);
          if (r === 'update') this.eseguoUpdate(row)
        })

    }

  }
  eseguoUpdate(row:any){
    let dialogRef = this.util.openDialog(SocioUpdate,
      {
        mode:'U',
        socio:row
      },{
        width: '800px',
        maxWidth: '90vw',
        height: 'auto',
        maxHeight: '100vw'
      }
    )
  }

  newSocio(){
  let dialogRef = this.util.openDialog(SocioUpdate,
      {
        mode:'C',
        socio:null
      },{
        width: '800px',
        maxWidth: '90vw',
        height: 'auto',
        maxHeight: '100vw'
      }
    )
  }
  
}
