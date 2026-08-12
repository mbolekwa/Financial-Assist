using System.Collections.Generic;
using System.Threading.Tasks;
using FinPilot.Api.Dtos;

namespace FinPilot.Api.Services
{
    public interface IIncomeService
    {
        Task<IEnumerable<IncomeDto>> GetAllAsync(string userId);
        Task<IncomeDto?> GetByIdAsync(string userId, int id);
        Task<IncomeDto> CreateAsync(string userId, CreateIncomeDto dto);
        Task<bool> UpdateAsync(string userId, int id, UpdateIncomeDto dto);
        Task<bool> DeleteAsync(string userId, int id);
    }
}