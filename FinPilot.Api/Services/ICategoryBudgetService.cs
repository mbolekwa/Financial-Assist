using System.Collections.Generic;
using System.Threading.Tasks;
using FinPilot.Api.Dtos;

namespace FinPilot.Api.Services
{
    public interface ICategoryBudgetService
    {
        Task<IEnumerable<CategoryBudgetDto>> GetAllAsync(string userId);
        Task<CategoryBudgetDto?> GetByIdAsync(string userId, int id);
        Task<CategoryBudgetDto?> CreateAsync(string userId, CreateCategoryBudgetDto dto);
        Task<bool?> UpdateAsync(string userId, int id, UpdateCategoryBudgetDto dto);
        Task<bool> DeleteAsync(string userId, int id);
    }
}
