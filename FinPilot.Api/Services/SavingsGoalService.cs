using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using FinPilot.Api.Data;
using FinPilot.Api.Dtos;
using FinPilot.Api.Models;

namespace FinPilot.Api.Services
{
    public class SavingsGoalService : ISavingsGoalService
    {
        private readonly FinPilotDbContext _db;

        public SavingsGoalService(FinPilotDbContext db)
        {
            _db = db;
        }

        public async Task<SavingsGoalDto> CreateAsync(string userId, CreateSavingsGoalDto dto)
        {
            var model = new SavingsGoal
            {
                UserId = userId,
                Title = dto.Title,
                TargetAmount = dto.TargetAmount,
                CurrentAmount = dto.CurrentAmount,
                TargetDate = dto.TargetDate
            };
            _db.SavingsGoals.Add(model);
            await _db.SaveChangesAsync();
            return new SavingsGoalDto
            {
                Id = model.Id,
                Title = model.Title,
                TargetAmount = model.TargetAmount,
                CurrentAmount = model.CurrentAmount,
                TargetDate = model.TargetDate
            };
        }

        public async Task<bool> DeleteAsync(string userId, int id)
        {
            var existing = await _db.SavingsGoals.FirstOrDefaultAsync(i => i.Id == id && i.UserId == userId);
            if (existing == null) return false;
            _db.SavingsGoals.Remove(existing);
            await _db.SaveChangesAsync();
            return true;
        }

        public async Task<IEnumerable<SavingsGoalDto>> GetAllAsync(string userId)
        {
            return await _db.SavingsGoals
                .Where(i => i.UserId == userId)
                .Select(i => new SavingsGoalDto
                {
                    Id = i.Id,
                    Title = i.Title,
                    TargetAmount = i.TargetAmount,
                    CurrentAmount = i.CurrentAmount,
                    TargetDate = i.TargetDate
                })
                .ToListAsync();
        }

        public async Task<SavingsGoalDto?> GetByIdAsync(string userId, int id)
        {
            var i = await _db.SavingsGoals.FirstOrDefaultAsync(x => x.Id == id && x.UserId == userId);
            if (i == null) return null;
            return new SavingsGoalDto
            {
                Id = i.Id,
                Title = i.Title,
                TargetAmount = i.TargetAmount,
                CurrentAmount = i.CurrentAmount,
                TargetDate = i.TargetDate
            };
        }

        public async Task<bool> UpdateAsync(string userId, int id, UpdateSavingsGoalDto dto)
        {
            var existing = await _db.SavingsGoals.FirstOrDefaultAsync(x => x.Id == id && x.UserId == userId);
            if (existing == null) return false;
            existing.Title = dto.Title;
            existing.TargetAmount = dto.TargetAmount;
            existing.CurrentAmount = dto.CurrentAmount;
            existing.TargetDate = dto.TargetDate;
            _db.SavingsGoals.Update(existing);
            await _db.SaveChangesAsync();
            return true;
        }
    }
}