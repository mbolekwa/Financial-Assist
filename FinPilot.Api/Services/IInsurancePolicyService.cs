using System.Collections.Generic;
using System.Threading.Tasks;
using FinPilot.Api.Dtos;

namespace FinPilot.Api.Services
{
    public interface IInsurancePolicyService
    {
        Task<IEnumerable<InsurancePolicyDto>> GetAllAsync(string userId);
        Task<InsurancePolicyDto?> GetByIdAsync(string userId, int id);
        Task<InsurancePolicyDto> CreateAsync(string userId, CreateInsurancePolicyDto dto);
        Task<bool> UpdateAsync(string userId, int id, UpdateInsurancePolicyDto dto);
        Task<bool> DeleteAsync(string userId, int id);
    }
}