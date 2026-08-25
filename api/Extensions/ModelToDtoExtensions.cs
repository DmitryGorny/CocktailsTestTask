using api.Dto;
using api.Models;
using System.Collections.Generic;
using System.Linq;

namespace api.Extensions
{
    public static class ModelToDtoExtensions
    {
        public static CocktailPreviewDto ToPreviewDto(this Cocktail cocktail)
        {
            if (cocktail == null) return null;

            return new CocktailPreviewDto
            {
                Id = cocktail.Id,
                Name = cocktail.Name,
                ImageBase64 = cocktail.ImageBase64,
                Description = cocktail.Description,
                Taste = cocktail.Taste,
                CreationTime = cocktail.CreationTime
            };
        }
    }
}
