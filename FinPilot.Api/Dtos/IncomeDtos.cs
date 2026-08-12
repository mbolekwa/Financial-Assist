using System;

namespace FinPilot.Api.Dtos
{
    public class IncomeDto
    {
        public int Id { get; set; }
        public decimal Amount { get; set; }
        public string Source { get; set; } = null!;
        public DateTime DateReceived { get; set; }
        public string? Notes { get; set; }
    }

    public class CreateIncomeDto
    {
        public decimal Amount { get; set; }
        public string Source { get; set; } = null!;
        public DateTime DateReceived { get; set; }
        public string? Notes { get; set; }
    }

    public class UpdateIncomeDto
    {
        public decimal Amount { get; set; }
        public string Source { get; set; } = null!;
        public DateTime DateReceived { get; set; }
        public string? Notes { get; set; }
    }
}