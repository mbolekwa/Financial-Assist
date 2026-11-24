import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { finalize } from 'rxjs';
import type { SavingsGoal } from '../models';
import { FinanceApiService } from '../services/finance-api.service';

@Component({
  selector: 'app-savings-goal-page',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './savings-goal-page.component.html'
})
export class SavingsGoalPageComponent implements OnInit {
  goals: SavingsGoal[] = [];
  loading = false;

  constructor(private financeApi: FinanceApiService) {}

  ngOnInit(): void {
    this.loading = true;
    this.financeApi.getSavingsGoals()
      .pipe(finalize(() => (this.loading = false)))
      .subscribe({
        next: (items) => (this.goals = items),
        error: () => (this.goals = [])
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
