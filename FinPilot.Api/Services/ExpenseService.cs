using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using FinPilot.Api.Data;
using FinPilot.Api.Dtos;
using FinPilot.Api.Models;

namespace FinPilot.Api.Services
{
    public class ExpenseService : IExpenseService
    {
        private readonly FinPilotDbContext _db;

        public ExpenseService(FinPilotDbContext db)
        {
            _db = db;
        }

        public async Task<ExpenseDto> CreateAsync(string userId, CreateExpenseDto dto)
        {
            var model = new Expense
            {
                UserId = userId,
                Amount = dto.Amount,
                Category = dto.Category,
                DateIncurred = dto.DateIncurred,
                Notes = dto.Notes
            };
            _db.Expenses.Add(model);
            await _db.SaveChangesAsync();
            return new ExpenseDto
            {
                Id = model.Id,
                Amount = model.Amount,
                Category = model.Category,
                DateIncurred = model.DateIncurred,
                Notes = model.Notes
            };
        }

        public async Task<bool> DeleteAsync(string userId, int id)
        {
            var existing = await _db.Expenses.FirstOrDefaultAsync(i => i.Id == id && i.UserId == userId);
            if (existing == null) return false;
            _db.Expenses.Remove(existing);
            await _db.SaveChangesAsync();
            return true;
        }

        public async Task<IEnumerable<ExpenseDto>> GetAllAsync(string userId)
        {
            return await _db.Expenses
                .Where(i => i.UserId == userId)
                .Select(i => new ExpenseDto
                {
                    Id = i.Id,
                    Amount = i.Amount,
                    Category = i.Category,
                    DateIncurred = i.DateIncurred,
                    Notes = i.Notes
                })
                .ToListAsync();
        }

        public async Task<ExpenseDto?> GetByIdAsync(string userId, int id)
        {
            var i = await _db.Expenses.FirstOrDefaultAsync(x => x.Id == id && x.UserId == userId);
            if (i == null) return null;
            return new ExpenseDto
            {
                Id = i.Id,
                Amount = i.Amount,
                Category = i.Category,
                DateIncurred = i.DateIncurred,
                Notes = i.Notes
            };
        }

        public async Task<bool> UpdateAsync(string userId, int id, UpdateExpenseDto dto)
        {
            var existing = await _db.Expenses.FirstOrDefaultAsync(x => x.Id == id && x.UserId == userId);
            if (existing == null) return false;
            existing.Amount = dto.Amount;
            existing.Category = dto.Category;
            existing.DateIncurred = dto.DateIncurred;
            existing.Notes = dto.Notes;
            _db.Expenses.Update(existing);
            await _db.SaveChangesAsync();
            return true;
        }
    }
}