namespace api.Dto
{
    public class PagedResult<T> where T : new()
    {
        public IEnumerable<T> Items { get; set; }
        public int TotalCount { get; set; }
    }
}
