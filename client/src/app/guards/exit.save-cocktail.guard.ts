import { inject } from "@angular/core";

import { DetailedTemplateComponent } from "@features/Cocktails/components/detailed/detailed-template/detailed-template.component";
import { DetailedMode } from "@features/Cocktails/models/DetailedMode";
import { CocktailsStore } from "@features/Cocktails/services/cocktails.store";

export const exitSaveCocktailtGuard=(component: DetailedTemplateComponent) => {
    const cocktailsStore = inject(CocktailsStore)

    if(component.detailedMode != DetailedMode.Read && !component.wasSaved()){
        let conf = confirm("Вы хотите покинуть страницу редактирования коктейля?");
        if(conf) cocktailsStore.setWasSaved(true)
        return conf
    }
    return true;
}