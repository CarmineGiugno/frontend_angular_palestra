import { Service, signal } from '@angular/core';

@Service()
export class AuthService {
    grant = signal({
        isLogged: false,
        isAdmin: false
    });

    constructor() {
        // restore the session after a page reload
        this.grant.set({
            isLogged: localStorage.getItem("isLogged") === "1",
            isAdmin: localStorage.getItem("isAdmin") === "1"
        });
    }

    setAutentificated(): void {
        localStorage.setItem("isLogged", "1");
        this.grant.update(g => ({ ...g, isLogged: true }));
    }

    setAdmin(): void {
        localStorage.setItem("isAdmin", "1");
        this.grant.update(g => ({ ...g, isLogged: true, isAdmin: true }));
    }

    setUser(): void {
        localStorage.setItem("isAdmin", "0");
        this.grant.update(g => ({ ...g, isLogged: true, isAdmin: false }));
    }

    resetAll(): void {
        localStorage.removeItem("isLogged");
        localStorage.removeItem("isAdmin");
        this.grant.set({ isLogged: false, isAdmin: false });
    }
}
