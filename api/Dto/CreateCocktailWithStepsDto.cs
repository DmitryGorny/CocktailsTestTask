namespace api.Dto
{
    public class CreateCocktailWithStepsDto
    {
        public CreateCocktailDto Cocktail { get; set; }
        public List<CreateStepDto> Steps { get; set; }
    }
}
