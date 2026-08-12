using System;

namespace FinPilot.Api.Dtos
{
    public class InsurancePolicyDto
    {
        public int Id { get; set; }
        public string Provider { get; set; } = null!;
        public string PolicyNumber { get; set; } = null!;
        public DateTime EffectiveDate { get; set; }
        public DateTime ExpiryDate { get; set; }
        public decimal CoverageAmount { get; set; }
        public string? Notes { get; set; }
    }

    public class CreateInsurancePolicyDto
    {
        public string Provider { get; set; } = null!;
        public string PolicyNumber { get; set; } = null!;
        public DateTime EffectiveDate { get; set; }
        public DateTime ExpiryDate { get; set; }
        public decimal CoverageAmount { get; set; }
        public string? Notes { get; set; }
    }

    public class UpdateInsurancePolicyDto
    {
        public string Provider { get; set; } = null!;
        public string PolicyNumber { get; set; } = null!;
        public DateTime EffectiveDate { get; set; }
        public DateTime ExpiryDate { get; set; }
        public decimal CoverageAmount { get; set; }
        public string? Notes { get; set; }
    }
}