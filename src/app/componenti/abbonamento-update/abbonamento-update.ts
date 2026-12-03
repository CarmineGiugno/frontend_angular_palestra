import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatChipsModule } from '@angular/material/chips';
import { MatDividerModule } from '@angular/material/divider';
import { DatePipe } from '@angular/common';
import { AbbonamentoServices } from '../../services/abbonamento-services';
import { AttivitaServices } from '../../services/attivita-services';

@Component({
  imports: [MatButtonModule, MatIconModule, MatDialogModule, ReactiveFormsModule, FormsModule,
            MatInputModule, MatSelectModule, MatChipsModule, MatDividerModule, DatePipe],
  selector: 'app-abbonamento-update',
  styleUrl: './abbonamento-update.css',
  templateUrl: './abbonamento-update.html',
})
export class AbbonamentoUpdate implements OnInit {
  private readonly data = inject(MAT_DIALOG_DATA);
  private readonly abbS = inject(AbbonamentoServices);
  private readonly attivitaS = inject(AttivitaServices);

  socio = this.data.socio;
  msg = signal("");
  editID = signal<number | null>(null);      // subscription being edited (null = new one)
  attivitaScelta: Record<number, number | null> = {};   // selected activity per subscription

  abboForm = new FormGroup({
    dataAbbonamento: new FormControl<string | null>(null, Validators.required),
    durataAbbonamento: new FormControl<number>(6, { nonNullable: true,
                                                    validators: [Validators.required, Validators.min(1)] })
  });

  // subscriptions with computed end date
  abbonamenti = computed(() =>
    this.abbS.abbonamenti().map(a => {
      const inizio = new Date(a.dataAbbonamento + 'T00:00:00');     // local midnight, not UTC
      const scadenza = new Date(inizio);
      scadenza.setMonth(scadenza.getMonth() + a.durataAbbonamento);   // duration in months
      const oggi = new Date();
      oggi.setHours(0, 0, 0, 0);
      const stato = scadenza < oggi ? 'scaduto' : inizio > oggi ? 'da iniziare' : 'attivo';
      return { ...a, scadenza, stato };
    })
  );

  get attivitaList() {
    return this.attivitaS.attivita();
  }

  ngOnInit(): void {
    this.abbS.abbonamenti.set([]);
    this.abbS.listBySocio(this.socio.id);
    this.attivitaS.list();
  }

  // activities not yet in this subscription
  attivitaDisponibili(abbo: any) {
    const presenti = (abbo.attivita ?? []).map((a: any) => a.id);
    return this.attivitaList.filter((a: any) => a.id && !presenti.includes(a.id));
  }

  onSubmit() {
    this.msg.set("");
    const v = this.abboForm.getRawValue();
    const id = this.editID();
    const call = id == null
      ? this.abbS.create({ socioID: this.socio.id, dataAbbonamento: v.dataAbbonamento!, durataAbbonamento: v.durataAbbonamento })
      : this.abbS.update({ id, socioID: this.socio.id, dataAbbonamento: v.dataAbbonamento!, durataAbbonamento: v.durataAbbonamento });
    call.subscribe({
      next: () => this.annulla(),
      error: (r: any) => this.msg.set(r.error?.msg ?? 'errore')
    });
  }

  modifica(abbo: any) {
    this.msg.set("");
    this.editID.set(abbo.id);
    this.abboForm.setValue({
      dataAbbonamento: abbo.dataAbbonamento,
      durataAbbonamento: abbo.durataAbbonamento
    });
  }

  annulla() {
    this.editID.set(null);
    this.abboForm.reset({ dataAbbonamento: null, durataAbbonamento: 6 });
  }

  elimina(abbo: any) {
    if (!confirm("Eliminare l'abbonamento del " + abbo.dataAbbonamento + "?")) return;
    this.msg.set("");
    this.abbS.delete(abbo.id, this.socio.id).subscribe({
      next: () => { if (this.editID() === abbo.id) this.annulla(); },
      error: (r: any) => this.msg.set(r.error?.msg ?? 'errore')
    });
  }

  aggiungiAttivita(abbo: any) {
    const attivitaID = this.attivitaScelta[abbo.id];
    if (!attivitaID) return;
    this.msg.set("");
    this.abbS.addAttivita(abbo.id, attivitaID).subscribe({
      next: () => this.attivitaScelta[abbo.id] = null,
      error: (r: any) => this.msg.set(r.error?.msg ?? 'errore')
    });
  }

  rimuoviAttivita(abbo: any, att: any) {
    this.msg.set("");
    this.abbS.removeAttivita(abbo.id, att.id).subscribe({
      error: (r: any) => this.msg.set(r.error?.msg ?? 'errore')
    });
  }
}
