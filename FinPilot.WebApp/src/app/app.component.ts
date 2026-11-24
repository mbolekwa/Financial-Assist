import { NgClass, NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { filter } from 'rxjs';
import { FinanceApiService } from './services/finance-api.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, NgIf, NgClass],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  isAuthenticated = false;

  navItems = [
    { label: 'Dashboard', route: '/dashboard' },
    { label: 'Income', route: '/incomes' },
    { label: 'Expenses', route: '/expenses' },
    { label: 'Savings', route: '/savings-goals' },
    { label: 'Insurance', route: '/insurance' }
  ];

  constructor(private financeApi: FinanceApiService, private router: Router) {
    this.syncAuthState();

    this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe(() => this.syncAuthState());
  }

  logout(): void {
    this.financeApi.clearToken();
    this.isAuthenticated = false;
    this.router.navigateByUrl('/login');
  }

  private syncAuthState(): void {
    this.isAuthenticated = !!this.financeApi.getToken();
  }
}

