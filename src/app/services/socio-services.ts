import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Service, signal } from '@angular/core';
import { tap } from 'rxjs';

@Service()
export class SocioServices {
    url = "http://localhost:9090/rest/socio/";

    private http = inject(HttpClient);

    socio = signal<any | null>([{}]);

    list(nome?:string, cognome?:string, attivita?:number){
        let params = new HttpParams();
        if (nome) params = params.set("nome", nome);
        if (cognome) params = params.set("cognome", cognome);
        if (attivita) params =params.set("attivita", attivita);
        this.http.get(this.url + "list", {params})
            .subscribe({
                next:((r:any) => {
                    this.socio.set(r);
                })
            })
    }

    create(body:{}){
        return this.http.post(this.url + "create", body)
            .pipe(tap(() => this.list()));
    }

    update(body:{}){
        return this.http.patch(this.url + "update", body)
            .pipe(tap(() => this.list()));
    }
}
