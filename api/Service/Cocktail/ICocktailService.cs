using api.Dto;
using api.Models;

namespace api.Service.Cocktail
{
    public interface ICocktailService
    {
        public Task<PagedResult<CocktailPreviewDto>> Get(int start, int size);
        public Task<Models.Cocktail> Get(int id);
        public Task Create(CreateCocktailDto createCocktail, List<CreateStepDto> steps, CancellationToken cancellationToken = default);
        public Task Delete(int id, CancellationToken cancellationToken = default);
        public Task Update(int id, CreateCocktailDto createCocktailDto, List<CreateStepDto> steps, CancellationToken cancellationToken = default);
    }
}
