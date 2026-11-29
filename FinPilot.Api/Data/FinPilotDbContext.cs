using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;
using FinPilot.Api.Models;

namespace FinPilot.Api.Data
{
    public class FinPilotDbContext : IdentityDbContext<ApplicationUser>
    {
        public FinPilotDbContext(DbContextOptions<FinPilotDbContext> options) : base(options) { }

        public DbSet<Income> Incomes { get; set; } = null!;
        public DbSet<Expense> Expenses { get; set; } = null!;
        public DbSet<SavingsGoal> SavingsGoals { get; set; } = null!;
        public DbSet<InsurancePolicy> InsurancePolicies { get; set; } = null!;
        public DbSet<CategoryBudget> CategoryBudgets { get; set; } = null!;

        protected override void OnModelCreating(ModelBuilder builder)
        {
            base.OnModelCreating(builder);
            // Additional model configuration goes here
        }
    }
}
