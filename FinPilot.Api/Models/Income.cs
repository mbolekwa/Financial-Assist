using System;

namespace FinPilot.Api.Models
{
    public class Income
    {
        public int Id { get; set; }
        public string UserId { get; set; } = null!;
        public decimal Amount { get; set; }
        public string Source { get; set; } = null!;
        public DateTime DateReceived { get; set; }
        public string? Notes { get; set; }
    }
}
