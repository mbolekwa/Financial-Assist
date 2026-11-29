import { HttpErrorResponse } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { finalize, Observable } from 'rxjs';
import { ApiService } from './api.service';
import { AuthService } from './auth.service';
import { CategoryBudget, Expense, FinancialData, FinancialRecord, Income, InsurancePolicy, SavingsGoal } from './models';

type Section = 'overview' | 'income' | 'expenses' | 'budgets' | 'goals' | 'insurance';
type AuthMode = 'login' | 'register';
type Activity = { id: string; kind: 'income' | 'expense'; label: string; amount: number; date: string };
type CategoryTotal = { name: string; amount: number };
type MonthSummary = { label: string; income: number; expenses: number };

const EMPTY_DATA: FinancialData = { incomes: [], expenses: [], goals: [], policies: [], budgets: [] };
const CATEGORY_COLORS = ['#1e8c72', '#8196ed', '#ef9b6c', '#d2a64e', '#8e79cb'];

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  readonly sections: { id: Section; label: string; icon: string }[] = [
    { id: 'overview', label: 'Overview', icon: '⌂' },
    { id: 'income', label: 'Income', icon: '↗' },
    { id: 'expenses', label: 'Expenses', icon: '↘' },
    { id: 'budgets', label: 'Budgets', icon: '◷' },
    { id: 'goals', label: 'Savings goals', icon: '◎' },
    { id: 'insurance', label: 'Insurance', icon: '◇' }
  ];

  readonly authenticated = signal(false);
  readonly authMode = signal<AuthMode>('login');
  readonly authBusy = signal(false);
  readonly authError = signal<string | null>(null);
  readonly loading = signal(false);
  readonly loadError = signal<string | null>(null);
  readonly actionBusy = signal(false);
  readonly actionError = signal<string | null>(null);
  readonly activeSection = signal<Section>('overview');
  readonly formOpen = signal(false);
  readonly editingId = signal<number | null>(null);
  readonly data = signal<FinancialData>(EMPTY_DATA);
  readonly categories = computed(() => this.makeCategoryTotals());
  readonly monthlySeries = computed(() => this.makeMonthlySeries());
  readonly monthlyIncome = computed(() => this.monthTotal(this.data().incomes, 'dateReceived'));
  readonly monthlyExpenses = computed(() => this.monthTotal(this.data().expenses, 'dateIncurred'));
  readonly totalSaved = computed(() => this.data().goals.reduce((sum, goal) => sum + goal.currentAmount, 0));
  readonly totalTargets = computed(() => this.data().goals.reduce((sum, goal) => sum + goal.targetAmount, 0));
  readonly totalCoverage = computed(() => this.data().policies.reduce((sum, policy) => sum + policy.coverageAmount, 0));
  readonly recentActivity = computed(() => this.makeRecentActivity());

  authEmail = '';
  authPassword = '';
  form = this.emptyForm();

  constructor(readonly auth: AuthService, private readonly api: ApiService) {
    this.authenticated.set(this.auth.hasToken());
    this.authEmail = this.auth.email();
    if (this.authenticated()) {
      this.loadData();
    }
  }

  setSection(section: Section): void {
    this.activeSection.set(section);
    this.actionError.set(null);
  }

  sectionTitle(): string {
    return this.sections.find((section) => section.id === this.activeSection())?.label ?? 'Overview';
  }

  sectionDescription(): string {
    switch (this.activeSection()) {
      case 'income': return 'Track the money coming into your account.';
      case 'expenses': return 'Review your spending and organize it by category.';
      case 'budgets': return 'Set monthly limits and see how your spending compares.';
      case 'goals': return 'Set targets and follow your savings progress.';
      case 'insurance': return 'Keep your coverage and policy dates together.';
      default: return 'Your financial overview.';
    }
  }

  sectionCount(): number {
    switch (this.activeSection()) {
      case 'income': return this.data().incomes.length;
      case 'expenses': return this.data().expenses.length;
      case 'budgets': return this.data().budgets.length;
      case 'goals': return this.data().goals.length;
      case 'insurance': return this.data().policies.length;
      default: return 0;
    }
  }

  singularLabel(): string {
    switch (this.activeSection()) {
      case 'income': return 'income';
      case 'expenses': return 'expense';
      case 'budgets': return 'budget';
      case 'goals': return 'goal';
      case 'insurance': return 'policy';
      default: return 'record';
    }
  }

  userInitial(): string {
    return this.auth.email().charAt(0).toUpperCase() || 'U';
  }

  todayLabel(): string {
    return new Intl.DateTimeFormat(undefined, { month: 'long', day: 'numeric', year: 'numeric' }).format(new Date());
  }

  money(amount: number): string {
    return new Intl.NumberFormat('en-ZA', { style: 'currency', currency: 'ZAR', maximumFractionDigits: 2 }).format(amount);
  }

  formatDate(date: string): string {
    const parsed = this.parseDate(date);
    return Number.isNaN(parsed.getTime()) ? '—' : new Intl.DateTimeFormat(undefined, { month: 'short', day: 'numeric', year: 'numeric' }).format(parsed);
  }

  goalProgress(goal: SavingsGoal): number {
    return goal.targetAmount <= 0 ? 0 : Math.min(100, Math.round(goal.currentAmount / goal.targetAmount * 100));
  }

  barHeight(value: number): number {
    const maximum = Math.max(1, ...this.monthlySeries().flatMap((month) => [month.income, month.expenses]));
    return value > 0 ? Math.max(4, value / maximum * 100) : 0;
  }

  categoryColor(index: number): string {
    return CATEGORY_COLORS[index % CATEGORY_COLORS.length];
  }

  categoryIndex(name: string): number {
    return this.categories().findIndex((category) => category.name === name);
  }

  categoryGradient(): string {
    const totals = this.categories();
    const total = totals.reduce((sum, category) => sum + category.amount, 0);
    if (!total) return '#e8eee9';
    let position = 0;
    const stops = totals.map((category, index) => {
      const start = position;
      position += category.amount / total * 100;
      return `${this.categoryColor(index)} ${start}% ${position}%`;
    });
    return `conic-gradient(${stops.join(', ')})`;
  }

  maskedPolicy(value: string): string {
    return value.length > 4 ? `•••• ${value.slice(-4)}` : value;
  }

  toggleAuthMode(): void {
    this.authMode.set(this.authMode() === 'login' ? 'register' : 'login');
    this.authError.set(null);
  }

  submitAuth(): void {
    this.authBusy.set(true);
    this.authError.set(null);
    const request = this.authMode() === 'login'
      ? this.auth.login(this.authEmail, this.authPassword)
      : this.auth.register(this.authEmail, this.authPassword);

    request.pipe(finalize(() => this.authBusy.set(false))).subscribe({
      next: () => {
        this.authenticated.set(true);
        this.authPassword = '';
        this.loadData();
      },
      error: (error: unknown) => this.authError.set(this.errorMessage(error))
    });
  }

  signOut(): void {
    this.auth.logout();
    this.authenticated.set(false);
    this.data.set(EMPTY_DATA);
    this.activeSection.set('overview');
  }

  loadData(): void {
    if (!this.authenticated()) return;
    this.loading.set(true);
    this.loadError.set(null);
    this.api.getFinancialData().pipe(finalize(() => this.loading.set(false))).subscribe({
      next: (data) => this.data.set(data),
      error: (error: unknown) => {
        if (error instanceof HttpErrorResponse && error.status === 401) {
          this.signOut();
          this.authError.set('Your session expired. Please sign in again.');
          return;
        }
        this.loadError.set(this.errorMessage(error));
      }
    });
  }

  openAddForm(): void {
    this.editingId.set(null);
    this.form = this.emptyForm();
    this.actionError.set(null);
    this.formOpen.set(true);
  }

  editRecord(record: FinancialRecord): void {
    this.editingId.set(record.id);
    this.form = this.emptyForm();
    if (this.activeSection() === 'income' && 'source' in record) {
      this.form = { ...this.form, amount: record.amount, source: record.source, dateReceived: this.dateValue(record.dateReceived), notes: record.notes ?? '' };
    } else if (this.activeSection() === 'expenses' && 'dateIncurred' in record) {
      this.form = { ...this.form, amount: record.amount, category: record.category, dateIncurred: this.dateValue(record.dateIncurred), notes: record.notes ?? '' };
    } else if (this.activeSection() === 'goals' && 'targetAmount' in record) {
      this.form = { ...this.form, title: record.title, targetAmount: record.targetAmount, currentAmount: record.currentAmount, targetDate: record.targetDate ? this.dateValue(record.targetDate) : '' };
    } else if (this.activeSection() === 'insurance' && 'policyNumber' in record) {
      this.form = { ...this.form, provider: record.provider, policyNumber: record.policyNumber, effectiveDate: this.dateValue(record.effectiveDate), expiryDate: this.dateValue(record.expiryDate), coverageAmount: record.coverageAmount, notes: record.notes ?? '' };
    } else if (this.activeSection() === 'budgets' && 'monthlyLimit' in record) {
      this.form = { ...this.form, category: record.category, monthlyLimit: record.monthlyLimit };
    }
    this.actionError.set(null);
    this.formOpen.set(true);
  }

  closeForm(): void {
    if (this.actionBusy()) return;
    this.formOpen.set(false);
    this.actionError.set(null);
  }

  saveRecord(): void {
    const id = this.editingId();
    const form = this.form;
    let request: Observable<unknown>;

    if (this.activeSection() === 'budgets' && !this.budgetAmountValid()) {
      this.actionError.set('Enter a positive monthly limit with no more than 2 decimal places.');
      return;
    }

    switch (this.activeSection()) {
      case 'income': {
        const payload = { amount: form.amount, source: form.source.trim(), dateReceived: form.dateReceived, notes: form.notes.trim() || null };
        request = id === null ? this.api.createIncome(payload) : this.api.updateIncome(id, payload);
        break;
      }
      case 'expenses': {
        const payload = { amount: form.amount, category: form.category.trim(), dateIncurred: form.dateIncurred, notes: form.notes.trim() || null };
        request = id === null ? this.api.createExpense(payload) : this.api.updateExpense(id, payload);
        break;
      }
      case 'goals': {
        const payload = { title: form.title.trim(), targetAmount: form.targetAmount, currentAmount: form.currentAmount, targetDate: form.targetDate || null };
        request = id === null ? this.api.createGoal(payload) : this.api.updateGoal(id, payload);
        break;
      }
      case 'insurance': {
        const payload = { provider: form.provider.trim(), policyNumber: form.policyNumber.trim(), effectiveDate: form.effectiveDate, expiryDate: form.expiryDate, coverageAmount: form.coverageAmount, notes: form.notes.trim() || null };
        request = id === null ? this.api.createPolicy(payload) : this.api.updatePolicy(id, payload);
        break;
      }
      case 'budgets': {
        const payload = { category: form.category.trim(), monthlyLimit: form.monthlyLimit };
        request = id === null ? this.api.createBudget(payload) : this.api.updateBudget(id, payload);
        break;
      }
      default:
        return;
    }

    this.actionBusy.set(true);
    this.actionError.set(null);
    request.pipe(finalize(() => this.actionBusy.set(false))).subscribe({
      next: () => {
        this.formOpen.set(false);
        this.loadData();
      },
      error: (error: unknown) => this.actionError.set(this.errorMessage(error))
    });
  }

  deleteRecord(record: FinancialRecord): void {
    if (!globalThis.confirm(`Delete this ${this.singularLabel()}? This cannot be undone.`)) return;
    let request: Observable<void>;
    switch (this.activeSection()) {
      case 'income': request = this.api.deleteIncome(record.id); break;
      case 'expenses': request = this.api.deleteExpense(record.id); break;
      case 'goals': request = this.api.deleteGoal(record.id); break;
      case 'insurance': request = this.api.deletePolicy(record.id); break;
      case 'budgets': request = this.api.deleteBudget(record.id); break;
      default: return;
    }

    request.subscribe({
      next: () => this.loadData(),
      error: (error: unknown) => this.loadError.set(this.errorMessage(error))
    });
  }

  private emptyForm() {
    const today = new Date().toISOString().slice(0, 10);
    return {
      amount: 0,
      source: '',
      dateReceived: today,
      category: '',
      dateIncurred: today,
      notes: '',
      title: '',
      targetAmount: 0,
      currentAmount: 0,
      targetDate: '',
      provider: '',
      policyNumber: '',
      effectiveDate: today,
      expiryDate: today,
      coverageAmount: 0,
      monthlyLimit: 0
    };
  }

  budgetSpent(budget: CategoryBudget): number {
    const now = new Date();
    const category = budget.category.trim().toLowerCase();
    return this.data().expenses.reduce((total, expense) => {
      const date = this.parseDate(expense.dateIncurred);
      return expense.category.trim().toLowerCase() === category &&
        date.getFullYear() === now.getFullYear() &&
        date.getMonth() === now.getMonth()
        ? total + expense.amount
        : total;
    }, 0);
  }

  budgetProgress(budget: CategoryBudget): number {
    return Math.min(100, Math.round(this.budgetSpent(budget) / budget.monthlyLimit * 100));
  }

  budgetAmountValid(): boolean {
    const amount = this.form.monthlyLimit;
    if (!Number.isFinite(amount) || amount < 0.01 || amount >= 1e16) return false;
    const decimalPlaces = amount.toString().split('.')[1]?.length ?? 0;
    return decimalPlaces <= 2;
  }

  budgetRemaining(budget: CategoryBudget): number {
    return Math.max(0, budget.monthlyLimit - this.budgetSpent(budget));
  }

  private dateValue(value: string): string {
    return value.slice(0, 10);
  }

  private parseDate(value: string): Date {
    const dateOnly = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
    return dateOnly
      ? new Date(Number(dateOnly[1]), Number(dateOnly[2]) - 1, Number(dateOnly[3]))
      : new Date(value);
  }

  private monthTotal<T extends Income | Expense>(items: T[], dateField: 'dateReceived' | 'dateIncurred'): number {
    const now = new Date();
    return items.reduce((sum, item) => {
      const date = this.parseDate(this.entryDate(item, dateField));
      return date.getFullYear() === now.getFullYear() && date.getMonth() === now.getMonth() ? sum + item.amount : sum;
    }, 0);
  }

  private entryDate(item: Income | Expense, field: 'dateReceived' | 'dateIncurred'): string {
    if (field === 'dateReceived' && 'dateReceived' in item) return item.dateReceived;
    if (field === 'dateIncurred' && 'dateIncurred' in item) return item.dateIncurred;
    return '';
  }

  private makeCategoryTotals(): CategoryTotal[] {
    const totals = new Map<string, number>();
    for (const expense of this.data().expenses) {
      const name = expense.category.trim() || 'Uncategorized';
      totals.set(name, (totals.get(name) ?? 0) + expense.amount);
    }
    return [...totals.entries()].map(([name, amount]) => ({ name, amount })).sort((a, b) => b.amount - a.amount);
  }

  private makeMonthlySeries(): MonthSummary[] {
    const now = new Date();
    const months = Array.from({ length: 6 }, (_, index) => new Date(now.getFullYear(), now.getMonth() - 5 + index, 1));
    return months.map((month) => {
      const totalForMonth = <T extends Income | Expense>(items: T[], field: 'dateReceived' | 'dateIncurred') =>
        items.reduce((total, item) => {
          const date = this.parseDate(this.entryDate(item, field));
          return date.getFullYear() === month.getFullYear() && date.getMonth() === month.getMonth() ? total + item.amount : total;
        }, 0);
      return {
        label: new Intl.DateTimeFormat(undefined, { month: 'short' }).format(month),
        income: totalForMonth(this.data().incomes, 'dateReceived'),
        expenses: totalForMonth(this.data().expenses, 'dateIncurred')
      };
    });
  }

  private makeRecentActivity(): Activity[] {
    const incomes: Activity[] = this.data().incomes.map((item) => ({
      id: `income-${item.id}`, kind: 'income', label: item.source, amount: item.amount, date: item.dateReceived
    }));
    const expenses: Activity[] = this.data().expenses.map((item) => ({
      id: `expense-${item.id}`, kind: 'expense', label: item.category, amount: item.amount, date: item.dateIncurred
    }));
    return [...incomes, ...expenses].sort((a, b) => this.parseDate(b.date).getTime() - this.parseDate(a.date).getTime()).slice(0, 5);
  }

  private errorMessage(error: unknown): string {
    if (error instanceof HttpErrorResponse) {
      if (error.status === 0) return 'Could not reach the API. Check that the backend is running and the development proxy is configured.';
      if (error.status === 401) return 'Your session has expired. Please sign in again.';
      if (error.status === 403) return 'You are not allowed to perform this action.';
      if (error.status >= 500) return 'The API could not complete the request. Please try again.';
      const responseMessage = error.error?.error ?? error.error?.title ?? error.error?.message;
      return typeof responseMessage === 'string' ? responseMessage : `The request failed (${error.status}). Check the submitted information and try again.`;
    }
    return 'Something went wrong. Please try again.';
  }
}
