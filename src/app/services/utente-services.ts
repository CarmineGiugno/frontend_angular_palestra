import { HttpClient } from '@angular/common/http';
import { inject, Service, signal } from '@angular/core';
import { tap } from 'rxjs';

@Service()
export class UtenteServices {
    url = "http://localhost:9090/rest/utente/";

    private http = inject(HttpClient);

    utenti = signal<any[]>([]);

    login(body:{}){
        return this.http.post(this.url + 'login', body);
    }

    create(body:{}){
        return this.http.post(this.url + 'create', body);
    }

    list() {
        this.http.get<any[]>(this.url + 'list')
            .subscribe({
                next: (r) => this.utenti.set(r)
            });
    }

    update(body: { userName: string; pwd?: string; email?: string; role?: string }) {
        return this.http.patch(this.url + 'update', body)
            .pipe(tap(() => this.list()));
    }

    delete(userName: string) {
        return this.http.delete(this.url + 'delete/' + encodeURIComponent(userName))
            .pipe(tap(() => this.list()));
    }
}