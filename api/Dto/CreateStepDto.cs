namespace api.Dto
{
    public class CreateStepDto
    {
        public int Order { get; set; }
        public string? ImageBase64 { get; set; }
        public string Text { get; set; }
    }
}
