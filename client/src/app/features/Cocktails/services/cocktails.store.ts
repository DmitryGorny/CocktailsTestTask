import { Injectable, signal } from "@angular/core";

@Injectable({
    providedIn: "root"
})
export class CocktailsStore {
    currentPage = signal(0)
    currentPageSize = signal(10)
    totalCount = signal(0)

    filtration = signal<FiltrationModel>({})

    wasSaved = signal<boolean>(true)

    setPage(index: number, size: number): void {
        this.currentPage.set(index);
        this.currentPageSize.set(size);
    }

    setTotalCount(total: number): void {
        this.totalCount.set(total);
    }

    setFiltration(filtrationValues: FiltrationModel): void {
         this.filtration.update(current => ({
            ...current,          
            ...filtrationValues  
        }));
    }

    setWasSaved(wasSaved: boolean): void {
        this.wasSaved.set(wasSaved)
    }
}