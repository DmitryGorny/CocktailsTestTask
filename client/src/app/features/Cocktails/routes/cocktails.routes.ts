import { Routes } from "@angular/router";

import { CoctailsListCardsComponent } from "@cocktails//components/cocktailsListCards/cocktails-list-cards.component";
import { CocktailsListTableComponent } from "@cocktails/components/cocktailsListTable/cocktails-list-table.component";

export const COCKTAIL_ROUTES: Routes = [
    { path: '', redirectTo: 'table', pathMatch: 'full'},
    { path: "cards", component: CoctailsListCardsComponent},
    { path: 'table', component: CocktailsListTableComponent},
]