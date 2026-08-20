using api.Dto;
using api.Models;

namespace api.Repository
{
    public interface ICocktailRepo
    {
        public void SetAllCocktails(List<Cocktail> cocktails); //необходимый костыль в силу отсутсвия БД,
                                                               //т.к. из memroyCache нельзя забрать больше чем один объект за раз
        public List<Cocktail> Get(int start, int size);
        public Cocktail Get(int id);
        public void Create(Cocktail cocktail);
        public void Update(Cocktail cocktail);
        public void Delete(int id);
        public int GetTotalCount();
    }
}
