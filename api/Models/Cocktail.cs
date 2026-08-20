namespace api.Models
{
    public class Cocktail
    {
        public int Id { get; set; }
        public string Name { get; set; }
        public string Description { get; set; }
        public string? ImageBase64 { get; set; }
        public Recipe Recipe { get; set; }
    }
}
