import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ApiService } from './api.service';
import { AuthService } from './auth.service';
import { App } from './app';
import { authInterceptor } from './auth.interceptor';

describe('ApiService', () => {
  let api: ApiService;
  let http: HttpTestingController;

  beforeEach(() => {
    localStorage.setItem('finpilot.token', 'test-token');
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(withInterceptors([authInterceptor])),
        provideHttpClientTesting(),
        AuthService
      ]
    });

    api = TestBed.inject(ApiService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    http.verify();
    localStorage.removeItem('finpilot.token');
    localStorage.removeItem('finpilot.email');
  });

  it('loads all financial resources with the authenticated API requests', () => {
    let received = false;
    api.getFinancialData().subscribe((data) => {
      received = true;
      expect(data).toEqual({ incomes: [], expenses: [], goals: [], policies: [], budgets: [] });
    });

    for (const endpoint of ['/api/Incomes', '/api/Expenses', '/api/SavingsGoals', '/api/InsurancePolicies', '/api/CategoryBudgets']) {
      const request = http.expectOne(endpoint);
      expect(request.request.method).toBe('GET');
      expect(request.request.headers.get('Authorization')).toBe('Bearer test-token');
      request.flush([]);
    }

    expect(received).toBeTrue();
  });

  it('creates, updates, and deletes category budgets using the matching API routes', () => {
    const payload = { category: 'Groceries', monthlyLimit: 2500 };
    api.createBudget(payload).subscribe();
    const create = http.expectOne('/api/CategoryBudgets');
    expect(create.request.method).toBe('POST');
    expect(create.request.body).toEqual(payload);
    create.flush({ id: 8, ...payload });

    api.updateBudget(8, payload).subscribe();
    const update = http.expectOne('/api/CategoryBudgets/8');
    expect(update.request.method).toBe('PUT');
    expect(update.request.body).toEqual(payload);
    update.flush(null);

    api.deleteBudget(8).subscribe();
    const remove = http.expectOne('/api/CategoryBudgets/8');
    expect(remove.request.method).toBe('DELETE');
    remove.flush(null);
  });

  it('creates, updates, and deletes expenses using the matching API routes', () => {
    const payload = { amount: 125.5, category: 'Groceries', dateIncurred: '2026-11-24', notes: null };
    api.createExpense(payload).subscribe();
    const create = http.expectOne('/api/Expenses');
    expect(create.request.method).toBe('POST');
    expect(create.request.body).toEqual(payload);
    create.flush({ id: 8, ...payload });

    api.updateExpense(8, payload).subscribe();
    const update = http.expectOne('/api/Expenses/8');
    expect(update.request.method).toBe('PUT');
    expect(update.request.body).toEqual(payload);
    update.flush(null);

    api.deleteExpense(8).subscribe();
    const remove = http.expectOne('/api/Expenses/8');
    expect(remove.request.method).toBe('DELETE');
    remove.flush(null);
  });

  it('saves the login token without attaching a stale token to the auth request', () => {
    const auth = TestBed.inject(AuthService);
    auth.login('user@example.com', 'password').subscribe();
    const request = http.expectOne('/api/Auth/login');
    expect(request.request.headers.has('Authorization')).toBeFalse();
    request.flush({ token: 'new-token' });
    expect(auth.getToken()).toBe('new-token');
    expect(auth.email()).toBe('user@example.com');
  });
});

describe('Budget validation', () => {
  beforeEach(() => {
    localStorage.removeItem('finpilot.token');
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(withInterceptors([authInterceptor])),
        provideHttpClientTesting(),
        AuthService
      ]
    });
  });

  it('accepts positive limits with up to two decimal places only', () => {
    const app = new App(TestBed.inject(AuthService), TestBed.inject(ApiService));

    app.form.monthlyLimit = 2500;
    expect(app.budgetAmountValid()).toBeTrue();
    app.form.monthlyLimit = 0.01;
    expect(app.budgetAmountValid()).toBeTrue();
    app.form.monthlyLimit = 0;
    expect(app.budgetAmountValid()).toBeFalse();
    app.form.monthlyLimit = 12.345;
    expect(app.budgetAmountValid()).toBeFalse();
  });
});
