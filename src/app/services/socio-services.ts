import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Service, signal } from '@angular/core';
import { tap } from 'rxjs';

@Service()
export class SocioServices {
    url = "http://localhost:9090/rest/socio/";

    private http = inject(HttpClient);

    socio = signal<any | null>([{}]);

    list(nome?:string, cosgnome?:string, attivita?:number){
        let params = new HttpParams();
        if (nome) params = params.set("nome", nome);
        if (cosgnome) params = params.set("cognome", cosgnome);
        if (attivita) params =params.set("attivita", attivita);
        this.http.get(this.url + "list", {params})
            .subscribe({
                next:((r:any) => {
                    this.socio.set(r);
                })
            })
    }
    update(body:{}){
        this.http.patch(this.url + "update", body)
            .pipe(tap(() => this.list()));
    }
}
