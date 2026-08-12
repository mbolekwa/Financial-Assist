using System.Collections.Generic;
using System.Threading.Tasks;
using FinPilot.Api.Dtos;

namespace FinPilot.Api.Services
{
    public interface ISavingsGoalService
    {
        Task<IEnumerable<SavingsGoalDto>> GetAllAsync(string userId);
        Task<SavingsGoalDto?> GetByIdAsync(string userId, int id);
        Task<SavingsGoalDto> CreateAsync(string userId, CreateSavingsGoalDto dto);
        Task<bool> UpdateAsync(string userId, int id, UpdateSavingsGoalDto dto);
        Task<bool> DeleteAsync(string userId, int id);
    }
}