
namespace api.Service.Json
{
    public interface ICocktailJsonService
    {
        Task<List<Models.Cocktail>> ReadAllAsync(string filePath, CancellationToken cancellationToken = default);
        Task<int> WriteAsync(string filePath, Models.Cocktail cocktail, CancellationToken cancellationToken = default);
        Task UpdateAsync(string filePath, Models.Cocktail cocktail, CancellationToken cancellationToken = default);
        Task DeleteAsync(string filePath, int id, CancellationToken cancellationToken = default);

    }
}
