import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { finalize } from 'rxjs';
import { FinanceApiService } from '../services/finance-api.service';

type AuthMode = 'login' | 'register';

@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login-page.component.html'
})
export class LoginPageComponent {
  authMode: AuthMode = 'login';
  email = 'user@example.com';
  password = 'Password123';
  isBusy = false;
  errorMessage = '';

  constructor(private financeApi: FinanceApiService, private router: Router) {}

  submitAuth(): void {
    this.isBusy = true;
    this.errorMessage = '';

    const request = this.authMode === 'login'
      ? this.financeApi.login(this.email, this.password)
      : this.financeApi.register(this.email, this.password);

    request
      .pipe(finalize(() => (this.isBusy = false)))
      .subscribe({
        next: (response) => {
          this.financeApi.setToken(response.token);
          this.router.navigateByUrl('/dashboard');
        },
        error: () => {
          this.errorMessage = 'Unable to sign in right now. Please confirm the backend is running and try again.';
        }
      });
  }
}
