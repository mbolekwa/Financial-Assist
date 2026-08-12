using System;

namespace FinPilot.Api.Dtos
{
    public class SavingsGoalDto
    {
        public int Id { get; set; }
        public string Title { get; set; } = null!;
        public decimal TargetAmount { get; set; }
        public decimal CurrentAmount { get; set; }
        public DateTime? TargetDate { get; set; }
    }

    public class CreateSavingsGoalDto
    {
        public string Title { get; set; } = null!;
        public decimal TargetAmount { get; set; }
        public decimal CurrentAmount { get; set; }
        public DateTime? TargetDate { get; set; }
    }

    public class UpdateSavingsGoalDto
    {
        public string Title { get; set; } = null!;
        public decimal TargetAmount { get; set; }
        public decimal CurrentAmount { get; set; }
        public DateTime? TargetDate { get; set; }
    }
}