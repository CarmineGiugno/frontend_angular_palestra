import { HttpClient } from '@angular/common/http';
import { inject, Service, signal } from '@angular/core';
import { tap } from 'rxjs';
import { SocioServices } from './socio-services';

@Service()
export class AbbonamentoServices {
    url = "http://localhost:9090/rest/abbonamento/";

    private readonly http = inject(HttpClient);
    private readonly socioS = inject(SocioServices);

    abbonamenti = signal<any[]>([]);
    private socioID: number | null = null;

    // load the subscriptions of one member
    listBySocio(socioID: number) {
        this.socioID = socioID;
        this.http.get<any[]>(this.url + "listBySocio/" + socioID)
            .subscribe({
                next: (r) => this.abbonamenti.set(r)
            });
    }

    // after every change: reload the dialog list and the members table
    private refresh() {
        if (this.socioID != null) this.listBySocio(this.socioID);
        this.socioS.list();
    }

    create(body: { socioID: number; dataAbbonamento: string; durataAbbonamento: number }) {
        return this.http.post(this.url + "create", body)
            .pipe(tap(() => this.refresh()));
    }

    update(body: { id: number; socioID: number; dataAbbonamento?: string; durataAbbonamento?: number }) {
        return this.http.patch(this.url + "update", body)
            .pipe(tap(() => this.refresh()));
    }

    delete(abboID: number, socioID: number) {
        return this.http.delete(this.url + "delete/" + abboID + "/" + socioID)
            .pipe(tap(() => this.refresh()));
    }

    addAttivita(abboID: number, attivitaID: number) {
        return this.http.post(this.url + "createAbbonamentoAttivita", { id: abboID, attivitaID })
            .pipe(tap(() => this.refresh()));
    }

    removeAttivita(abboID: number, attivitaID: number) {
        return this.http.delete(this.url + "deleteAbbonamentoAttivita/" + abboID + "/" + attivitaID)
            .pipe(tap(() => this.refresh()));
    }
}
