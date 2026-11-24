import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { finalize } from 'rxjs';
import type { InsurancePolicy } from '../models';
import { FinanceApiService } from '../services/finance-api.service';

@Component({
  selector: 'app-insurance-page',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './insurance-page.component.html'
})
export class InsurancePageComponent implements OnInit {
  policies: InsurancePolicy[] = [];
  loading = false;

  constructor(private financeApi: FinanceApiService) {}

  ngOnInit(): void {
    this.loading = true;
    this.financeApi.getInsurancePolicies()
      .pipe(finalize(() => (this.loading = false)))
      .subscribe({
        next: (items) => (this.policies = items),
        error: () => (this.policies = [])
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
