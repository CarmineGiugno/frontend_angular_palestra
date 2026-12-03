import { Component, computed, inject, OnInit } from '@angular/core';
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
import { CertificatoUpdate } from '../certificato-update/certificato-update';
import { DatePipe } from '@angular/common';
import { AbbonamentoUpdate } from '../abbonamento-update/abbonamento-update';

@Component({
  imports: [MatCardModule, MatButtonModule, MatLabel, MatFormFieldModule, MatSelectModule, 
    FormsModule, MatInputModule, MatIconModule, MatDividerModule, DatePipe, AbbonamentoUpdate ],
  selector: 'app-list-socio',
  styleUrl: './list-socio.css',
  templateUrl: './list-socio.html',
})
export class ListSocio implements OnInit{
  private readonly socioS = inject(SocioServices);
  private readonly attivitaS = inject(AttivitaServices);
  private readonly util = inject(UtilitiesServices);
  protected readonly auth   = inject(AuthService);
  
  nome:any = null;
  cognome:any = null;
  attivita:any = null;

  soci = computed(() =>
    (this.socioS.socio() ?? []).map((s: any) => ({
      ...s,
      certInfo: this.certInfo(s.certificato),
      abboInfo: this.abboInfo(s.abbonamento)
    }))
  );

  private certInfo(c: any) {
    if (!c?.dataCertificato) return null;
    const scadenza = new Date(c.dataCertificato);
    scadenza.setFullYear(scadenza.getFullYear() + 1);   // validity: 1 year
    const oggi = new Date();
    oggi.setHours(0, 0, 0, 0);
    return { tipo: c.tipo, scadenza, scaduto: scadenza < oggi };
  }

  // active subscriptions = start date <= today <= start date + duration (months)
  private abboInfo(lista: any[] | null | undefined) {
    const oggi = new Date();
    oggi.setHours(0, 0, 0, 0);
    const scadenze = (lista ?? [])
      .filter(a => a?.dataAbbonamento && new Date(a.dataAbbonamento + 'T00:00:00') <= oggi)   // local midnight, not UTC
      .map(a => {
        const scadenza = new Date(a.dataAbbonamento + 'T00:00:00');
        scadenza.setMonth(scadenza.getMonth() + (a.durataAbbonamento ?? 0));
        return scadenza;
      })
      .filter(scadenza => scadenza >= oggi);
    return {
      totale: lista?.length ?? 0,
      attivi: scadenze.length,
      // the furthest end date among the active ones
      scadenza: scadenze.length ? new Date(Math.max(...scadenze.map(d => d.getTime()))) : null
    };
  }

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
    if (this.auth.grant().isLogged){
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
          if (r === 'update') this.eseguoUpdate(row);
          if (r === 'certificato') this.eseguoCertificato(row);
          if (r === 'abbonamento') this.eseguoAbbonamento(row);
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

  eseguoCertificato(row: any) {
  this.util.openDialog(CertificatoUpdate, { socio: row }, { width: '500px', maxWidth: '90vw' });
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

  eseguoAbbonamento(row: any) {
    this.util.openDialog(AbbonamentoUpdate, { socio: row }, { width: '800px', maxWidth: '90vw' });
  }
  
}
