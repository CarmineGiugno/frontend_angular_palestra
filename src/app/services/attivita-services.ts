import { HttpClient } from '@angular/common/http';
import { inject, Service, signal } from '@angular/core';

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

}
