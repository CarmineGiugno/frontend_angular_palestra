import { HttpClient } from '@angular/common/http';
import { inject, Service, signal } from '@angular/core';
import { tap } from 'rxjs';

@Service()
export class AttivitaServices {
    url = "http://localhost:9090/rest/attivita/";

    private http = inject(HttpClient);
    attivita = signal<any | null>([{}]);

    list(){
        this.http.get(this.url + "list")
            .subscribe({
                next:((r:any) => {
                    this.attivita.set(r);
                })
            })
    }

    create(body: { descrizione: string; prezzo: number }) {
        return this.http.post(this.url + "create", body)
            .pipe(tap(() => this.list()));
    }

    update(body: { id: number; descrizione?: string; prezzo?: number }) {
        return this.http.patch(this.url + "update", body)
            .pipe(tap(() => this.list()));
    }

    delete(id: number) {
        return this.http.delete(this.url + "delete/" + id)
            .pipe(tap(() => this.list()));
    }
}