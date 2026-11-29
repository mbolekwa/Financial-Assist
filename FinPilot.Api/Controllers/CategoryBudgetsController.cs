using System.Security.Claims;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using FinPilot.Api.Dtos;
using FinPilot.Api.Services;

namespace FinPilot.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class CategoryBudgetsController : ControllerBase
    {
        private readonly ICategoryBudgetService _service;

        public CategoryBudgetsController(ICategoryBudgetService service)
        {
            _service = service;
        }

        private string GetUserId() => User.FindFirst("uid")?.Value ?? User.FindFirst(ClaimTypes.NameIdentifier)?.Value ?? "";

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            return Ok(await _service.GetAllAsync(GetUserId()));
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> Get(int id)
        {
            var budget = await _service.GetByIdAsync(GetUserId(), id);
            return budget == null ? NotFound() : Ok(budget);
        }

        [HttpPost]
        public async Task<IActionResult> Create([FromBody] CreateCategoryBudgetDto dto)
        {
            var created = await _service.CreateAsync(GetUserId(), dto);
            if (created == null) return Conflict(new { Error = "A budget already exists for this category." });
            return CreatedAtAction(nameof(Get), new { id = created.Id }, created);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, [FromBody] UpdateCategoryBudgetDto dto)
        {
            var result = await _service.UpdateAsync(GetUserId(), id, dto);
            if (result == null) return NotFound();
            if (!result.Value) return Conflict(new { Error = "A budget already exists for this category." });
            return NoContent();
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var deleted = await _service.DeleteAsync(GetUserId(), id);
            return deleted ? NoContent() : NotFound();
        }
    }
}
