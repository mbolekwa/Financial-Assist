import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { finalize, forkJoin } from 'rxjs';
import type { Expense, Income, InsurancePolicy, SavingsGoal } from '../models';
import { FinanceApiService } from '../services/finance-api.service';

@Component({
  selector: 'app-dashboard-page',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard-page.component.html'
})
export class DashboardPageComponent implements OnInit {
  incomes: Income[] = [];
  expenses: Expense[] = [];
  savingsGoals: SavingsGoal[] = [];
  insurancePolicies: InsurancePolicy[] = [];
  isBusy = false;
  summary = {
    income: 0,
    expenses: 0,
    savings: 0,
    balance: 0,
    insured: 0
  };

  constructor(private financeApi: FinanceApiService) {}

  ngOnInit(): void {
    this.loadDashboard();
  }

  formatCurrency(value: number): string {
    return new Intl.NumberFormat('en-ZA', {
      style: 'currency',
      currency: 'ZAR',
      maximumFractionDigits: 2
    }).format(value || 0);
  }

  private loadDashboard(): void {
    this.isBusy = true;

    forkJoin({
      incomes: this.financeApi.getIncomes(),
      expenses: this.financeApi.getExpenses(),
      savingsGoals: this.financeApi.getSavingsGoals(),
      insurancePolicies: this.financeApi.getInsurancePolicies()
    })
      .pipe(finalize(() => (this.isBusy = false)))
      .subscribe({
        next: (data) => {
          this.incomes = data.incomes;
          this.expenses = data.expenses;
          this.savingsGoals = data.savingsGoals;
          this.insurancePolicies = data.insurancePolicies;
          this.summary.income = this.incomes.reduce((sum, item) => sum + Number(item.amount || 0), 0);
          this.summary.expenses = this.expenses.reduce((sum, item) => sum + Number(item.amount || 0), 0);
          this.summary.savings = this.savingsGoals.reduce((sum, item) => sum + Number(item.currentAmount || 0), 0);
          this.summary.insured = this.insurancePolicies.reduce((sum, item) => sum + Number(item.coverageAmount || 0), 0);
          this.summary.balance = this.summary.income - this.summary.expenses;
        },
        error: () => {
          this.isBusy = false;
        }
      });
  }
}
