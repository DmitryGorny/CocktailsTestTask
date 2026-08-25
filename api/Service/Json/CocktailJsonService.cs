
using System.Text.Json;

namespace api.Service.Json
{
    public class CocktailJsonService : ICocktailJsonService
    {
        private readonly JsonSerializerOptions _jsonOptions;

        public CocktailJsonService()
        {
            _jsonOptions = new JsonSerializerOptions
            {
                WriteIndented = true,                              
                PropertyNamingPolicy = JsonNamingPolicy.CamelCase,  
                DefaultIgnoreCondition = System.Text.Json.Serialization.JsonIgnoreCondition.WhenWritingNull,
                PropertyNameCaseInsensitive = true,
            };
        }
        public async Task<List<Models.Cocktail>> ReadAllAsync(string filePath, CancellationToken cancellationToken = default)
        {
            var text = await File.ReadAllTextAsync(filePath);

            var cocktails = JsonSerializer.Deserialize<List<Models.Cocktail>>(text, _jsonOptions);
            if (cocktails == null)
            {
                throw new Exception("Failed to deserialize cocktails from JSON.");
            }

            return cocktails;
        }

        public async Task<int> WriteAsync(string filePath, Models.Cocktail cocktail, CancellationToken cancellationToken = default)
        {
            var cocktails = await ReadAllAsync(filePath, cancellationToken);

            var id = cocktails.Last().Id + 1;
            cocktail.Id = id;
             
            cocktails.Add(cocktail);

            var json = JsonSerializer.Serialize(cocktails, _jsonOptions);
            await File.WriteAllTextAsync(filePath, json, cancellationToken);

            return id;
        }

        public async Task DeleteAsync(string filePath, int id, CancellationToken cancellationToken = default)
        {
            var cocktails = await ReadAllAsync(filePath, cancellationToken);

            Models.Cocktail? cocktail = cocktails.FirstOrDefault(c => c.Id == id);
            if (cocktail == null)
                throw new Exception($"Cocktail with id {id} not found.");

            cocktails.Remove(cocktail);
             

            var json = JsonSerializer.Serialize(cocktails, _jsonOptions);
            await File.WriteAllTextAsync(filePath, json, cancellationToken);
        }

        public async Task UpdateAsync(string filePath, Models.Cocktail cocktail, CancellationToken cancellationToken = default)
        {
            var cocktails = await ReadAllAsync(filePath, cancellationToken);

            Models.Cocktail? FoundCocktail = cocktails.FirstOrDefault(c => c.Id == cocktail.Id);

            if (FoundCocktail == null)
                throw new Exception($"Cocktail with id {cocktail.Id} not found.");

            cocktails.Remove(FoundCocktail);
            cocktails.Add(cocktail);
            

            var json = JsonSerializer.Serialize(cocktails, _jsonOptions);
            await File.WriteAllTextAsync(filePath, json, cancellationToken);
        }
    }
}
