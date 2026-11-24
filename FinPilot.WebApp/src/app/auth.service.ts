import { HttpClient } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { Observable, tap } from 'rxjs';

interface TokenResponse {
  token: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly tokenKey = 'finpilot.token';
  private readonly emailKey = 'finpilot.email';
  readonly email = signal(localStorage.getItem(this.emailKey) ?? '');

  constructor(private readonly http: HttpClient) {}

  hasToken(): boolean {
    return !!localStorage.getItem(this.tokenKey);
  }

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  login(email: string, password: string): Observable<TokenResponse> {
    return this.http.post<TokenResponse>('/api/Auth/login', { email, password }).pipe(
      tap((response) => this.saveSession(response.token, email))
    );
  }

  register(email: string, password: string): Observable<TokenResponse> {
    return this.http.post<TokenResponse>('/api/Auth/register', { email, password }).pipe(
      tap((response) => this.saveSession(response.token, email))
    );
  }

  logout(): void {
    localStorage.removeItem(this.tokenKey);
    localStorage.removeItem(this.emailKey);
    this.email.set('');
  }

  private saveSession(token: string, email: string): void {
    localStorage.setItem(this.tokenKey, token);
    localStorage.setItem(this.emailKey, email);
    this.email.set(email);
  }
}
