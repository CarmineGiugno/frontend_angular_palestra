import { Service, signal } from '@angular/core';

@Service()
export class AuthService {
    isLogged = signal(false);

    setAutentificated(): void {
        localStorage.setItem("isLogged", "1");
        this.isLogged.set(true);
    }

    setAdmin(): void {
        localStorage.setItem("isAdmin", "1");
    }

    setUser(): void {
        localStorage.setItem("isAdmin", "0");
    }

    resetAll(): void {
        localStorage.removeItem("isLogged");
        localStorage.removeItem("isAdmin");
        this.isLogged.set(false);
    }

    isAutentificated(): boolean {
        return localStorage.getItem("isLogged") === "1";

    }

    isRoleAdmin(): boolean {
        return localStorage.getItem("isAdmin") === "1";
    }
}
