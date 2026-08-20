using api.Dto;
using api.Models;
using api.Service.Cocktail;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;

namespace api.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class CocktailsController : ControllerBase
    {
        private readonly ICocktailService _cocktailService;

        public CocktailsController(ICocktailService cocktailService)
        {
            _cocktailService = cocktailService;
        }

        [HttpGet]
        public async Task<ActionResult<PagedResult<CocktailPreviewDto>>> Get([FromQuery] int start, [FromQuery] int size)
        {
            try
            {
                var cocktails = await _cocktailService.Get(start, size);
                return Ok(cocktails);
            }
            catch (Exception ex) 
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<Cocktail>> Get([FromRoute] int id)
        {
            try
            {
                var cocktail = await _cocktailService.Get(id);
                return Ok(cocktail);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost]
        public async Task<ActionResult> Create([FromBody] CreateCocktailWithStepsDto request)
        {
            try
            {
                await _cocktailService.Create(request.Cocktail, request.Steps);
                return NoContent();
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }


        [HttpPatch("{id}")]
        public async Task<ActionResult> Update(
            [FromRoute] int id,
            [FromBody] CreateCocktailWithStepsDto request)
        {
            try
            {
                await _cocktailService.Update(id, request.Cocktail, request.Steps);
                return NoContent();
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpDelete("{id}")]
        public ActionResult Delete([FromRoute] int id)
        {
            try
            {
                _cocktailService.Delete(id);
                return NoContent();
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
    }
}
