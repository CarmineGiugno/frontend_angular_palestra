import { Service, signal } from '@angular/core';

@Service()
export class AuthService {
    grant = signal({
        isLogged: false,
        isAdmin: false,
        userName: null as string | null
    });

    constructor() {
        // restore the session after a page reload
        const userName = localStorage.getItem("userName");
        if (localStorage.getItem("isLogged") === "1" && userName) {
            this.grant.set({
                isLogged: true,
                isAdmin: localStorage.getItem("isAdmin") === "1",
                userName
            });
        } else {
            // old session without userName (or no session): start logged out
            this.resetAll();
        }
    }

    setAutentificated(userName: string): void {
        localStorage.setItem("isLogged", "1");
        localStorage.setItem("userName", userName);
        this.grant.update(g => ({ ...g, isLogged: true, userName }));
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
        localStorage.removeItem("userName");
        this.grant.set({ isLogged: false, isAdmin: false, userName: null });
    }
}