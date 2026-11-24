import { Routes } from '@angular/router';
import { authGuard } from './auth.guard';
import { DashboardPageComponent } from './pages/dashboard-page.component';
import { ExpensePageComponent } from './pages/expense-page.component';
import { IncomePageComponent } from './pages/income-page.component';
import { InsurancePageComponent } from './pages/insurance-page.component';
import { LoginPageComponent } from './pages/login-page.component';
import { SavingsGoalPageComponent } from './pages/savings-goal-page.component';

export const routes: Routes = [
  { path: 'login', component: LoginPageComponent },
  { path: 'dashboard', component: DashboardPageComponent, canActivate: [authGuard] },
  { path: 'incomes', component: IncomePageComponent, canActivate: [authGuard] },
  { path: 'expenses', component: ExpensePageComponent, canActivate: [authGuard] },
  { path: 'savings-goals', component: SavingsGoalPageComponent, canActivate: [authGuard] },
  { path: 'insurance', component: InsurancePageComponent, canActivate: [authGuard] },
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: '**', redirectTo: '/dashboard' }
];
