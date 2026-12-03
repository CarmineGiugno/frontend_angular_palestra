import { Component, inject, OnInit, signal, ViewChild } from '@angular/core';
import { FormControl, FormGroup, FormGroupDirective, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { CurrencyPipe } from '@angular/common';
import { AttivitaServices } from '../../services/attivita-services';

@Component({
  imports: [MatCardModule, MatButtonModule, MatIconModule, MatInputModule, ReactiveFormsModule, CurrencyPipe],
  selector: 'app-attivita',
  styleUrl: './attivita.css',
  templateUrl: './attivita.html',
})
export class Attivita implements OnInit {
  private readonly attivitaS = inject(AttivitaServices);

  msg = signal("");
  editID = signal<number | null>(null);      // activity being edited (null = new one)
  @ViewChild(FormGroupDirective) formDir?: FormGroupDirective;

  attForm = new FormGroup({
    descrizione: new FormControl<string>("", { nonNullable: true,
                                               validators: [Validators.required, Validators.maxLength(100)] }),
    prezzo: new FormControl<number | null>(null, [Validators.required, Validators.min(0)])
  });

  get attivitaList() {
    // the service starts with [{}]: skip empty placeholders
    return (this.attivitaS.attivita() ?? []).filter((a: any) => a?.id);
  }

  ngOnInit(): void {
    this.attivitaS.list();
  }

  onSubmit() {
    this.msg.set("");
    const v = this.attForm.getRawValue();
    const body = { descrizione: v.descrizione.trim(), prezzo: v.prezzo! };
    const id = this.editID();
    const call = id == null
      ? this.attivitaS.create(body)
      : this.attivitaS.update({ id, ...body });
    call.subscribe({
      next: () => this.annulla(),
      error: (r: any) => this.msg.set(r.error?.msg ?? 'errore')
    });
  }

  modifica(att: any) {
    this.msg.set("");
    this.editID.set(att.id);
    this.attForm.setValue({ descrizione: att.descrizione, prezzo: att.prezzo });
  }

  annulla() {
    this.editID.set(null);
    // resetForm also clears the "submitted" state, so empty fields are not shown in red
    this.formDir?.resetForm({ descrizione: "", prezzo: null });
  }

  elimina(att: any) {
    if (!confirm("Eliminare l'attività " + att.descrizione + "?")) return;
    this.msg.set("");
    this.attivitaS.delete(att.id).subscribe({
      next: () => { if (this.editID() === att.id) this.annulla(); },
      // e.g. the activity is still used by a subscription
      error: (r: any) => this.msg.set(r.error?.msg ?? 'errore')
    });
  }
}