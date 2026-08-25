interface CocktailCard {
    id: number,
    name: string,
    creationTime: string,
    description: string,
    imageBase64?: string,
    taste: string,
    recipe: Recipe
}
