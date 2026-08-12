using System.Collections.Generic;
using System.Threading.Tasks;
using FinPilot.Api.Dtos;

namespace FinPilot.Api.Services
{
    public interface IExpenseService
    {
        Task<IEnumerable<ExpenseDto>> GetAllAsync(string userId);
        Task<ExpenseDto?> GetByIdAsync(string userId, int id);
        Task<ExpenseDto> CreateAsync(string userId, CreateExpenseDto dto);
        Task<bool> UpdateAsync(string userId, int id, UpdateExpenseDto dto);
        Task<bool> DeleteAsync(string userId, int id);
    }
}