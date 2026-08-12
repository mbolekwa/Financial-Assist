using System.Security.Claims;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using FinPilot.Api.Services;
using FinPilot.Api.Dtos;

namespace FinPilot.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class InsurancePoliciesController : ControllerBase
    {
        private readonly IInsurancePolicyService _service;

        public InsurancePoliciesController(IInsurancePolicyService service)
        {
            _service = service;
        }

        private string GetUserId() => User.FindFirst("uid")?.Value ?? User.FindFirst(ClaimTypes.NameIdentifier)?.Value ?? "";

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var userId = GetUserId();
            var items = await _service.GetAllAsync(userId);
            return Ok(items);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> Get(int id)
        {
            var userId = GetUserId();
            var item = await _service.GetByIdAsync(userId, id);
            if (item == null) return NotFound();
            return Ok(item);
        }

        [HttpPost]
        public async Task<IActionResult> Create([FromBody] CreateInsurancePolicyDto dto)
        {
            var userId = GetUserId();
            var created = await _service.CreateAsync(userId, dto);
            return CreatedAtAction(nameof(Get), new { id = created.Id }, created);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, [FromBody] UpdateInsurancePolicyDto dto)
        {
            var userId = GetUserId();
            var ok = await _service.UpdateAsync(userId, id, dto);
            if (!ok) return NotFound();
            return NoContent();
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var userId = GetUserId();
            var ok = await _service.DeleteAsync(userId, id);
            if (!ok) return NotFound();
            return NoContent();
        }
    }
}