using api.Dto;
using api.Models;
using Microsoft.Extensions.Caching.Memory;

namespace api.Repository
{
    public class CocktailRepo : ICocktailRepo
    {
        private IMemoryCache _cache;
        public CocktailRepo(IMemoryCache cache)
        {
            _cache = cache;
        }

        public void Create(Cocktail cocktail)
        {
            _cache.Set(cocktail.Id, cocktail);

            _cache.TryGetValue("All", out List<Cocktail>? cocktails);
            if (cocktails != null)
            {
                cocktails.Add(cocktail);
            }
            _cache.Set("All", cocktails);
        }

        public void Delete(int id)
        {
            _cache.Remove(id);

            _cache.TryGetValue("All", out List<Cocktail>? cocktails);

            if(cocktails != null)
            {
                var cocktailToRemove = cocktails.FirstOrDefault(c => c.Id == id);
                if (cocktailToRemove != null)
                {
                    cocktails.Remove(cocktailToRemove);
                }
            }
            _cache.Set("All", cocktails);
        }

        public List<Cocktail> Get(int start, int size)
        {
            _cache.TryGetValue("All", out List<Cocktail>? cocktails);

            if (cocktails == null)
                throw new Exception("List of coctails wasnt found");

            return cocktails.Skip(start).Take(size).ToList();
        }

        public Cocktail Get(int id)
        {
            _cache.TryGetValue(id, out Cocktail? cocktail);

            if (cocktail == null)
                throw new Exception("Cocktail wasnt found");
            return cocktail;
        }

        public void SetAllCocktails(List<Cocktail> cocktails)
        {
            _cache.Set("All", cocktails);

            foreach(var cocktail in cocktails)
            {
                _cache.Set(cocktail.Id, cocktail);
            }
        }

        public void Update(Cocktail cocktail)
        {
            Delete(cocktail.Id);
            Create(cocktail);
        }

        public int GetTotalCount()
        {
            _cache.TryGetValue("All", out List<Cocktail>? cocktails);
            if (cocktails == null)
                throw new Exception("List of coctails wasnt found");
            return cocktails.Count;
        }
    }
}
