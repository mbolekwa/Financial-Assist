using System;

namespace FinPilot.Api.Models
{
    public class InsurancePolicy
    {
        public int Id { get; set; }
        public string UserId { get; set; } = null!;
        public string Provider { get; set; } = null!;
        public string PolicyNumber { get; set; } = null!;
        public DateTime EffectiveDate { get; set; }
        public DateTime ExpiryDate { get; set; }
        public decimal CoverageAmount { get; set; }
        public string? Notes { get; set; }
    }
}
