namespace api.Dto
{
    public class CocktailPreviewDto
    {
        public int Id { get; set; }
        public string Name { get; set; }
        public string? ImageBase64 { get; set; }
        public string Description { get; set; }
        public string Taste { get; set; }
        public DateTime CreationTime { get; set; }

    }
}
