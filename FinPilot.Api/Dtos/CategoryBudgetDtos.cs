using System.ComponentModel.DataAnnotations;

namespace FinPilot.Api.Dtos
{
    public class CategoryBudgetDto
    {
        public int Id { get; set; }
        public string Category { get; set; } = null!;
        public decimal MonthlyLimit { get; set; }
    }

    public class CreateCategoryBudgetDto
    {
        [Required]
        [StringLength(100)]
        public string Category { get; set; } = null!;

        [ValidMonthlyLimit]
        public decimal MonthlyLimit { get; set; }
    }

    public class UpdateCategoryBudgetDto
    {
        [Required]
        [StringLength(100)]
        public string Category { get; set; } = null!;

        [ValidMonthlyLimit]
        public decimal MonthlyLimit { get; set; }
    }
}
