
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

import { User } from '../data/user';
import { AuthResponse } from '../data/authresponse';

@Injectable({
    providedIn: 'root'
})
export class AuthenticationService {

    private apiBaseUrl = 'http://localhost:3000/api';
    private tokenKey = 'travlr-token';

    constructor(private http: HttpClient) {}

    public getToken(): string | null {
        return localStorage.getItem(this.tokenKey);
    }

    public saveToken(token: string): void {
        localStorage.setItem(this.tokenKey, token);
    }

    public logout(): void {
        localStorage.removeItem(this.tokenKey);
    }

    public login(user: User): Observable<AuthResponse> {
        return this.http.post<AuthResponse>(
            `${this.apiBaseUrl}/login`, user
        ).pipe(
            tap(response => this.saveToken(response.token))
        );
    }

    public register(user: User): Observable<AuthResponse> {
        return this.http.post<AuthResponse>(
            `${this.apiBaseUrl}/register`, user
        ).pipe(
            tap(response => this.saveToken(response.token))
        );
    }

    public isLoggedIn(): boolean {
        const token = this.getToken();

        if (token) {
            try {
                const payload = JSON.parse(
                    atob(token.split('.')[1]
                        .replace(/-/g, '+')
                        .replace(/_/g, '/'))
                );

                return payload.exp > Date.now() / 1000;
            } catch {
                return false;
            }
        }

        return false;
    }
}
