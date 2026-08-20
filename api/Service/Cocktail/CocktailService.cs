using api.Dto;
using api.Extensions;
using api.Models;
using api.Repository;
using api.Service.Json;

namespace api.Service.Cocktail
{
    public class CocktailService : ICocktailService
    {
        private readonly ICocktailRepo _repo;
        private readonly ICocktailJsonService _jsonService;
        private readonly IConfiguration _config;

        public CocktailService(ICocktailRepo repo, ICocktailJsonService jsonService, IConfiguration config)
        {
            _repo = repo;
            _config = config;
            _jsonService = jsonService;
        }

        public async Task Create(CreateCocktailDto createCocktail, List<CreateStepDto> steps, CancellationToken cancellationToken = default)
        {
            var cocktail = await CreateCocktailEntity(createCocktail, steps);

            var id = await _jsonService.WriteAsync(_config["JsonFilePath"]!, cocktail, cancellationToken);
            cocktail.Id = id;

            _repo.Create(cocktail);
        }

        public async Task Delete(int id, CancellationToken cancellationToken = default)
        {
            _repo.Delete(id);
            await _jsonService.DeleteAsync(_config["JsonFilePath"]!, id, cancellationToken);
        }

        public async Task<PagedResult<CocktailPreviewDto>> Get(int start, int size)
        {
            try
            {
                return new PagedResult<CocktailPreviewDto> {
                    Items = _repo.Get(start, size).Select(c => c.ToPreviewDto()).ToList(),
                    TotalCount = _repo.GetTotalCount()
                };
            } catch (Exception ex)
            {
                await SetAllCocktails();
                return new PagedResult<CocktailPreviewDto> {
                    Items = _repo.Get(start, size).Select(c => c.ToPreviewDto()).ToList(),
                    TotalCount = _repo.GetTotalCount()
                };
            }
        }

        public async Task<Models.Cocktail> Get(int id)
        {
            try
            {
                return _repo.Get(id);
            }
            catch (Exception ex) 
            {
                await SetAllCocktails();
                return _repo.Get(id);
            }
        }

        public async Task Update(int id, CreateCocktailDto createCocktailDto, List<CreateStepDto> steps, CancellationToken cancellationToken = default)
        {
            var cocktail = await CreateCocktailEntity(createCocktailDto, steps);
            cocktail.Id = id;

            _repo.Update(cocktail);
            await _jsonService.UpdateAsync(_config["JsonFilePath"]!, cocktail, cancellationToken);
        }

        private async Task<Models.Cocktail> CreateCocktailEntity(CreateCocktailDto createCocktail, List<CreateStepDto> steps)
        {
            var cocktail = createCocktail.ToCocktail();
            var recipe = new Recipe();

            var stepsList = steps.Select(s => s.ToStep()).ToList();

            recipe.Steps = stepsList;

            cocktail.Recipe = recipe;

            return cocktail;
        }

        private async Task SetAllCocktails(CancellationToken ct = default)
        {
            var cocktails = await _jsonService.ReadAllAsync(_config["JsonFilePath"]!, ct);
            _repo.SetAllCocktails(cocktails);
        }
    }
}
