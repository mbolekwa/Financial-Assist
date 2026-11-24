import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { finalize } from 'rxjs';
import type { Expense } from '../models';
import { FinanceApiService } from '../services/finance-api.service';

@Component({
  selector: 'app-expense-page',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './expense-page.component.html'
})
export class ExpensePageComponent implements OnInit {
  expenses: Expense[] = [];
  loading = false;

  constructor(private financeApi: FinanceApiService) {}

  ngOnInit(): void {
    this.loading = true;
    this.financeApi.getExpenses()
      .pipe(finalize(() => (this.loading = false)))
      .subscribe({
        next: (items) => (this.expenses = items),
        error: () => (this.expenses = [])
      });
  }

  formatCurrency(value: number): string {
    return new Intl.NumberFormat('en-ZA', {
      style: 'currency',
      currency: 'ZAR',
      maximumFractionDigits: 2
    }).format(value || 0);
  }
}
