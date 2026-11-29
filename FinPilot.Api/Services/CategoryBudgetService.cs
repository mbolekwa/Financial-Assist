using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using FinPilot.Api.Data;
using FinPilot.Api.Dtos;
using FinPilot.Api.Models;

namespace FinPilot.Api.Services
{
    public class CategoryBudgetService : ICategoryBudgetService
    {
        private readonly FinPilotDbContext _db;

        public CategoryBudgetService(FinPilotDbContext db)
        {
            _db = db;
        }

        public async Task<CategoryBudgetDto?> CreateAsync(string userId, CreateCategoryBudgetDto dto)
        {
            var category = dto.Category.Trim();
            if (await CategoryExistsAsync(userId, category, null)) return null;

            var model = new CategoryBudget
            {
                UserId = userId,
                Category = category,
                MonthlyLimit = dto.MonthlyLimit
            };
            _db.CategoryBudgets.Add(model);
            await _db.SaveChangesAsync();
            return ToDto(model);
        }

        public async Task<bool> DeleteAsync(string userId, int id)
        {
            var existing = await _db.CategoryBudgets.FirstOrDefaultAsync(b => b.Id == id && b.UserId == userId);
            if (existing == null) return false;
            _db.CategoryBudgets.Remove(existing);
            await _db.SaveChangesAsync();
            return true;
        }

        public async Task<IEnumerable<CategoryBudgetDto>> GetAllAsync(string userId)
        {
            return await _db.CategoryBudgets
                .Where(b => b.UserId == userId)
                .OrderBy(b => b.Category)
                .Select(b => new CategoryBudgetDto
                {
                    Id = b.Id,
                    Category = b.Category,
                    MonthlyLimit = b.MonthlyLimit
                })
                .ToListAsync();
        }

        public async Task<CategoryBudgetDto?> GetByIdAsync(string userId, int id)
        {
            var budget = await _db.CategoryBudgets.FirstOrDefaultAsync(b => b.Id == id && b.UserId == userId);
            return budget == null ? null : ToDto(budget);
        }

        public async Task<bool?> UpdateAsync(string userId, int id, UpdateCategoryBudgetDto dto)
        {
            var existing = await _db.CategoryBudgets.FirstOrDefaultAsync(b => b.Id == id && b.UserId == userId);
            if (existing == null) return null;

            var category = dto.Category.Trim();
            if (await CategoryExistsAsync(userId, category, id)) return false;

            existing.Category = category;
            existing.MonthlyLimit = dto.MonthlyLimit;
            await _db.SaveChangesAsync();
            return true;
        }

        private Task<bool> CategoryExistsAsync(string userId, string category, int? exceptId)
        {
            var normalizedCategory = category.ToLower();
            return _db.CategoryBudgets.AnyAsync(b =>
                b.UserId == userId &&
                b.Category.ToLower() == normalizedCategory &&
                (!exceptId.HasValue || b.Id != exceptId.Value));
        }

        private static CategoryBudgetDto ToDto(CategoryBudget budget) => new()
        {
            Id = budget.Id,
            Category = budget.Category,
            MonthlyLimit = budget.MonthlyLimit
        };
    }
}
