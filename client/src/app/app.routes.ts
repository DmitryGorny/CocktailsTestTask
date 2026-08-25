import { Routes } from '@angular/router';

import { CocktailMainComponent } from '@features/Cocktails/components/cocktailMain/cocktail-main.component';
import { DetailedTemplateComponent } from '@features/Cocktails/components/detailed/detailed-template/detailed-template.component';
import { exitSaveCocktailtGuard } from '@guards/exit.save-cocktail.guard';

export const routes: Routes = [
    {path: "cocktails", 
        component: CocktailMainComponent, 
        loadChildren: () => import('./features/Cocktails/routes/cocktails.routes').then(m => m.COCKTAIL_ROUTES)
    },
    { 
        path: 'detailed/:id/mode/:detailedMode', 
        component: DetailedTemplateComponent,
        canDeactivate: [exitSaveCocktailtGuard]
    },
    { path: "**", redirectTo: "cocktails"}

];
