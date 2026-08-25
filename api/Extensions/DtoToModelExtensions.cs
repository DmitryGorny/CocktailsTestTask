using api.Dto;
using api.Models;

namespace api.Extensions
{
    public static class DtoToModelExtensions
    {
        public static Step ToStep(this CreateStepDto dto)
        {
            return new Step
            {
                Order = dto.Order,
                Text = dto.Text,
                ImageBase64 = dto.ImageBase64
            };
        }

        public static Cocktail ToCocktail(this CreateCocktailDto dto)
        {
            if (dto == null) return null;

            return new Cocktail
            {
                Name = dto.Name,
                Description = dto.Description,
                ImageBase64 = dto.ImageBase64,
                Taste = dto.Taste,
                CreationTime = dto.CreationTime
            };
        }
    }
}
