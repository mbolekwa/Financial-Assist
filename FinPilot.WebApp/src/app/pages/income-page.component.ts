import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { finalize } from 'rxjs';
import type { Income } from '../models';
import { FinanceApiService } from '../services/finance-api.service';

@Component({
  selector: 'app-income-page',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './income-page.component.html'
})
export class IncomePageComponent implements OnInit {
  incomes: Income[] = [];
  loading = false;

  constructor(private financeApi: FinanceApiService) {}

  ngOnInit(): void {
    this.loading = true;
    this.financeApi.getIncomes()
      .pipe(finalize(() => (this.loading = false)))
      .subscribe({
        next: (items) => (this.incomes = items),
        error: () => (this.incomes = [])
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
