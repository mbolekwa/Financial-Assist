export interface Income {
  id: number;
  amount: number;
  source: string;
  dateReceived: string;
  notes: string | null;
}

export interface Expense {
  id: number;
  amount: number;
  category: string;
  dateIncurred: string;
  notes: string | null;
}

export interface SavingsGoal {
  id: number;
  title: string;
  targetAmount: number;
  currentAmount: number;
  targetDate: string | null;
}

export interface InsurancePolicy {
  id: number;
  provider: string;
  policyNumber: string;
  effectiveDate: string;
  expiryDate: string;
  coverageAmount: number;
  notes: string | null;
}

export interface CategoryBudget {
  id: number;
  category: string;
  monthlyLimit: number;
}

export interface FinancialData {
  incomes: Income[];
  expenses: Expense[];
  goals: SavingsGoal[];
  policies: InsurancePolicy[];
  budgets: CategoryBudget[];
}

export type FinancialRecord = Income | Expense | SavingsGoal | InsurancePolicy | CategoryBudget;
