using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace FinPilot.Api.Models
{
    public class CategoryBudget
    {
        public int Id { get; set; }
        public string UserId { get; set; } = null!;
        [MaxLength(100)]
        public string Category { get; set; } = null!;
        [Column(TypeName = "decimal(18,2)")]
        public decimal MonthlyLimit { get; set; }
    }
}
