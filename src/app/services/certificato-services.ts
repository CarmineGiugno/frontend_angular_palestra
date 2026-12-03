import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { tap } from 'rxjs';
import { SocioServices } from './socio-services';

@Service()
export class CertificatoServices {
    url = "http://localhost:9090/rest/certificato/";

    private readonly http = inject(HttpClient);
    private readonly socioS = inject(SocioServices);

    update(body: { socioID: number; dataCertificato: string; tipo: boolean }) {
        return this.http.put(this.url + "update", body)
            .pipe(tap(() => this.socioS.list()));   // reload: the cert lives inside SocioDTO
    }
}
