using System;

namespace FinPilot.Api.Dtos
{
    public class ExpenseDto
    {
        public int Id { get; set; }
        public decimal Amount { get; set; }
        public string Category { get; set; } = null!;
        public DateTime DateIncurred { get; set; }
        public string? Notes { get; set; }
    }

    public class CreateExpenseDto
    {
        public decimal Amount { get; set; }
        public string Category { get; set; } = null!;
        public DateTime DateIncurred { get; set; }
        public string? Notes { get; set; }
    }

    public class UpdateExpenseDto
    {
        public decimal Amount { get; set; }
        public string Category { get; set; } = null!;
        public DateTime DateIncurred { get; set; }
        public string? Notes { get; set; }
    }
}