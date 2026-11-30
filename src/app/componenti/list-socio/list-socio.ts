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

@Component({
  imports: [MatCardModule, MatButtonModule, MatLabel, MatFormFieldModule, MatSelectModule, 
    FormsModule, MatInputModule, MatIconModule ],
  selector: 'app-list-socio',
  styleUrl: './list-socio.css',
  templateUrl: './list-socio.html',
})
export class ListSocio implements OnInit{
  private readonly socioS = inject(SocioServices);
  private readonly attivitaS = inject(AttivitaServices);
  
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
}
