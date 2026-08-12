using System;

namespace FinPilot.Api.Models
{
    public class Expense
    {
        public int Id { get; set; }
        public string UserId { get; set; } = null!;
        public decimal Amount { get; set; }
        public string Category { get; set; } = null!;
        public DateTime DateIncurred { get; set; }
        public string? Notes { get; set; }
    }
}
