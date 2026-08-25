namespace api.Dto
{
    public class CreateCocktailDto
    {
        public string Name { get; set; }
        public string Description { get; set; }
        public string? ImageBase64 { get; set; }
        public string Taste { get; set; }
        public DateTime CreationTime { get; set; }
    }
}
