using System;
using System.ComponentModel.DataAnnotations;

namespace FinPilot.Api.Dtos
{
    [AttributeUsage(AttributeTargets.Property | AttributeTargets.Field)]
    public sealed class ValidMonthlyLimitAttribute : ValidationAttribute
    {
        private const decimal Minimum = 0.01m;
        private const decimal Maximum = 9999999999999999.99m;

        public ValidMonthlyLimitAttribute()
        {
            ErrorMessage = "Monthly limit must be at least 0.01, no more than 9999999999999999.99, and have at most 2 decimal places.";
        }

        public override bool IsValid(object? value)
        {
            return value is decimal amount &&
                amount >= Minimum &&
                amount <= Maximum &&
                decimal.Round(amount, 2) == amount;
        }
    }
}
