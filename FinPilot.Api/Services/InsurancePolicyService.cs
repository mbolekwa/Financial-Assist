using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using FinPilot.Api.Data;
using FinPilot.Api.Dtos;
using FinPilot.Api.Models;

namespace FinPilot.Api.Services
{
    public class InsurancePolicyService : IInsurancePolicyService
    {
        private readonly FinPilotDbContext _db;

        public InsurancePolicyService(FinPilotDbContext db)
        {
            _db = db;
        }

        public async Task<InsurancePolicyDto> CreateAsync(string userId, CreateInsurancePolicyDto dto)
        {
            var model = new InsurancePolicy
            {
                UserId = userId,
                Provider = dto.Provider,
                PolicyNumber = dto.PolicyNumber,
                EffectiveDate = dto.EffectiveDate,
                ExpiryDate = dto.ExpiryDate,
                CoverageAmount = dto.CoverageAmount,
                Notes = dto.Notes
            };
            _db.InsurancePolicies.Add(model);
            await _db.SaveChangesAsync();
            return new InsurancePolicyDto
            {
                Id = model.Id,
                Provider = model.Provider,
                PolicyNumber = model.PolicyNumber,
                EffectiveDate = model.EffectiveDate,
                ExpiryDate = model.ExpiryDate,
                CoverageAmount = model.CoverageAmount,
                Notes = model.Notes
            };
        }

        public async Task<bool> DeleteAsync(string userId, int id)
        {
            var existing = await _db.InsurancePolicies.FirstOrDefaultAsync(i => i.Id == id && i.UserId == userId);
            if (existing == null) return false;
            _db.InsurancePolicies.Remove(existing);
            await _db.SaveChangesAsync();
            return true;
        }

        public async Task<IEnumerable<InsurancePolicyDto>> GetAllAsync(string userId)
        {
            return await _db.InsurancePolicies
                .Where(i => i.UserId == userId)
                .Select(i => new InsurancePolicyDto
                {
                    Id = i.Id,
                    Provider = i.Provider,
                    PolicyNumber = i.PolicyNumber,
                    EffectiveDate = i.EffectiveDate,
                    ExpiryDate = i.ExpiryDate,
                    CoverageAmount = i.CoverageAmount,
                    Notes = i.Notes
                })
                .ToListAsync();
        }

        public async Task<InsurancePolicyDto?> GetByIdAsync(string userId, int id)
        {
            var i = await _db.InsurancePolicies.FirstOrDefaultAsync(x => x.Id == id && x.UserId == userId);
            if (i == null) return null;
            return new InsurancePolicyDto
            {
                Id = i.Id,
                Provider = i.Provider,
                PolicyNumber = i.PolicyNumber,
                EffectiveDate = i.EffectiveDate,
                ExpiryDate = i.ExpiryDate,
                CoverageAmount = i.CoverageAmount,
                Notes = i.Notes
            };
        }

        public async Task<bool> UpdateAsync(string userId, int id, UpdateInsurancePolicyDto dto)
        {
            var existing = await _db.InsurancePolicies.FirstOrDefaultAsync(x => x.Id == id && x.UserId == userId);
            if (existing == null) return false;
            existing.Provider = dto.Provider;
            existing.PolicyNumber = dto.PolicyNumber;
            existing.EffectiveDate = dto.EffectiveDate;
            existing.ExpiryDate = dto.ExpiryDate;
            existing.CoverageAmount = dto.CoverageAmount;
            existing.Notes = dto.Notes;
            _db.InsurancePolicies.Update(existing);
            await _db.SaveChangesAsync();
            return true;
        }
    }
}