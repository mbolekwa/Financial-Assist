import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { forkJoin, Observable } from 'rxjs';
import { CategoryBudget, Expense, FinancialData, Income, InsurancePolicy, SavingsGoal } from './models';

export type IncomePayload = Omit<Income, 'id'>;
export type ExpensePayload = Omit<Expense, 'id'>;
export type GoalPayload = Omit<SavingsGoal, 'id'>;
export type PolicyPayload = Omit<InsurancePolicy, 'id'>;
export type BudgetPayload = Omit<CategoryBudget, 'id'>;

@Injectable({ providedIn: 'root' })
export class ApiService {
  constructor(private readonly http: HttpClient) {}

  getFinancialData(): Observable<FinancialData> {
    return forkJoin({
      incomes: this.http.get<Income[]>('/api/Incomes'),
      expenses: this.http.get<Expense[]>('/api/Expenses'),
      goals: this.http.get<SavingsGoal[]>('/api/SavingsGoals'),
      policies: this.http.get<InsurancePolicy[]>('/api/InsurancePolicies'),
      budgets: this.http.get<CategoryBudget[]>('/api/CategoryBudgets')
    });
  }

  createIncome(payload: IncomePayload): Observable<Income> {
    return this.http.post<Income>('/api/Incomes', payload);
  }

  updateIncome(id: number, payload: IncomePayload): Observable<void> {
    return this.http.put<void>(`/api/Incomes/${id}`, payload);
  }

  deleteIncome(id: number): Observable<void> {
    return this.http.delete<void>(`/api/Incomes/${id}`);
  }

  createExpense(payload: ExpensePayload): Observable<Expense> {
    return this.http.post<Expense>('/api/Expenses', payload);
  }

  updateExpense(id: number, payload: ExpensePayload): Observable<void> {
    return this.http.put<void>(`/api/Expenses/${id}`, payload);
  }

  deleteExpense(id: number): Observable<void> {
    return this.http.delete<void>(`/api/Expenses/${id}`);
  }

  createGoal(payload: GoalPayload): Observable<SavingsGoal> {
    return this.http.post<SavingsGoal>('/api/SavingsGoals', payload);
  }

  updateGoal(id: number, payload: GoalPayload): Observable<void> {
    return this.http.put<void>(`/api/SavingsGoals/${id}`, payload);
  }

  deleteGoal(id: number): Observable<void> {
    return this.http.delete<void>(`/api/SavingsGoals/${id}`);
  }

  createPolicy(payload: PolicyPayload): Observable<InsurancePolicy> {
    return this.http.post<InsurancePolicy>('/api/InsurancePolicies', payload);
  }

  updatePolicy(id: number, payload: PolicyPayload): Observable<void> {
    return this.http.put<void>(`/api/InsurancePolicies/${id}`, payload);
  }

  deletePolicy(id: number): Observable<void> {
    return this.http.delete<void>(`/api/InsurancePolicies/${id}`);
  }

  createBudget(payload: BudgetPayload): Observable<CategoryBudget> {
    return this.http.post<CategoryBudget>('/api/CategoryBudgets', payload);
  }

  updateBudget(id: number, payload: BudgetPayload): Observable<void> {
    return this.http.put<void>(`/api/CategoryBudgets/${id}`, payload);
  }

  deleteBudget(id: number): Observable<void> {
    return this.http.delete<void>(`/api/CategoryBudgets/${id}`);
  }
}
