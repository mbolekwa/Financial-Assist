using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using FinPilot.Api.Data;
using FinPilot.Api.Dtos;
using FinPilot.Api.Models;

namespace FinPilot.Api.Services
{
    public class IncomeService : IIncomeService
    {
        private readonly FinPilotDbContext _db;

        public IncomeService(FinPilotDbContext db)
        {
            _db = db;
        }

        public async Task<IncomeDto> CreateAsync(string userId, CreateIncomeDto dto)
        {
            var model = new Income
            {
                UserId = userId,
                Amount = dto.Amount,
                Source = dto.Source,
                DateReceived = dto.DateReceived,
                Notes = dto.Notes
            };
            _db.Incomes.Add(model);
            await _db.SaveChangesAsync();
            return new IncomeDto
            {
                Id = model.Id,
                Amount = model.Amount,
                Source = model.Source,
                DateReceived = model.DateReceived,
                Notes = model.Notes
            };
        }

        public async Task<bool> DeleteAsync(string userId, int id)
        {
            var existing = await _db.Incomes.FirstOrDefaultAsync(i => i.Id == id && i.UserId == userId);
            if (existing == null) return false;
            _db.Incomes.Remove(existing);
            await _db.SaveChangesAsync();
            return true;
        }

        public async Task<IEnumerable<IncomeDto>> GetAllAsync(string userId)
        {
            return await _db.Incomes
                .Where(i => i.UserId == userId)
                .Select(i => new IncomeDto
                {
                    Id = i.Id,
                    Amount = i.Amount,
                    Source = i.Source,
                    DateReceived = i.DateReceived,
                    Notes = i.Notes
                })
                .ToListAsync();
        }

        public async Task<IncomeDto?> GetByIdAsync(string userId, int id)
        {
            var i = await _db.Incomes.FirstOrDefaultAsync(x => x.Id == id && x.UserId == userId);
            if (i == null) return null;
            return new IncomeDto
            {
                Id = i.Id,
                Amount = i.Amount,
                Source = i.Source,
                DateReceived = i.DateReceived,
                Notes = i.Notes
            };
        }

        public async Task<bool> UpdateAsync(string userId, int id, UpdateIncomeDto dto)
        {
            var existing = await _db.Incomes.FirstOrDefaultAsync(x => x.Id == id && x.UserId == userId);
            if (existing == null) return false;
            existing.Amount = dto.Amount;
            existing.Source = dto.Source;
            existing.DateReceived = dto.DateReceived;
            existing.Notes = dto.Notes;
            _db.Incomes.Update(existing);
            await _db.SaveChangesAsync();
            return true;
        }
    }
}