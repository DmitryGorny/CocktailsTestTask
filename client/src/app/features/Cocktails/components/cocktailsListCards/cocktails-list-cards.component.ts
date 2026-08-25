import { Component, computed, effect, OnInit, signal } from '@angular/core';
import {MatCardModule} from '@angular/material/card';
import { Router } from '@angular/router';
import { DatePipe } from '@angular/common';
import { MatIcon } from '@angular/material/icon';

import { CocktailsService } from '@cocktails/services/cocktails.service';
import { TruncatePipe } from '@cocktails/pipes/truncate-pipe';
import { CocktailsStore } from '@cocktails/services/cocktails.store';
import { DetailedMode } from '@cocktails/models/DetailedMode';

@Component({
  selector: 'app-coctails-list-cards',
  imports: [MatCardModule, TruncatePipe, DatePipe, MatIcon],
  templateUrl: './cocktails-list-cards.component.html',
  styleUrl: './cocktails-list-cards.component.css',
  standalone: true
})
export class CoctailsListCardsComponent implements OnInit {
  private rawCocktails = signal<CocktailPreview[]>([]);
  cocktails = computed(() => this.filterApplied(this.rawCocktails(), this.cocktailsStore.filtration()))

  defaultCardPictureUrl: string = "cocktail.png"

  constructor(
    private cocktailsService: CocktailsService,
    private cocktailsStore: CocktailsStore,
    private router: Router
  ) {
    effect(() => {
      this.GetCocktails(this.cocktailsStore.currentPage(), this.cocktailsStore.currentPageSize())
    })
  }

  ngOnInit(): void {
    this.cocktailsStore.setPage(0, 10)
  }

  openDetailedPage(id: number): void {
    this.router.navigate(['/detailed', id, 'mode', DetailedMode.Read])
  }

  private GetCocktails(page: number, size: number): void {
    this.cocktailsService.Get(page, size).subscribe({
        next: (data: PagedResult<CocktailPreview>) => { //обработать ошибки
          this.rawCocktails.set(data.items)
          this.cocktailsStore.setTotalCount(data.totalCount)
        }
    })
  }

  onEdit(id: number, event: Event): void {
    event.stopPropagation();
    this.router.navigate(['/detailed', id, 'mode', DetailedMode.Update])
  }

  openCreatePage() {
    this.router.navigate(['/detailed', 0, 'mode', DetailedMode.Create])
  }

  onDelete(id: number, event: Event): void {
    event.stopPropagation();
    this.cocktailsService.Delete(id).subscribe({
      next: () => {
        this.GetCocktails(this.cocktailsStore.currentPage(), this.cocktailsStore.currentPageSize())
      }
    })
  }

 private filterApplied(rawCocktails: CocktailPreview[], filterValues: FiltrationModel): CocktailPreview[] {
  return rawCocktails.filter((cocktail) => {

    const matchesName = !filterValues.name || filterValues.name.length === 0
      || filterValues.name.includes(cocktail.name);

    const matchesDescription = !filterValues.description || filterValues.description.length === 0
      || filterValues.description.includes(cocktail.description);

    const matchesTaste = !filterValues.taste || filterValues.taste.length === 0
      || filterValues.taste.includes(cocktail.taste);

    let matchesDateRange = true;
    if (filterValues.startDate || filterValues.endDate) {
      const date = new Date(cocktail.creationTime).getTime();
      const start = filterValues.startDate ? new Date(filterValues.startDate).setHours(0, 0, 0, 0) : -Infinity;
      const end = filterValues.endDate ? new Date(filterValues.endDate).setHours(23, 59, 59, 999) : Infinity;
      matchesDateRange = date >= start && date <= end;
    }

    return matchesName && matchesDescription && matchesTaste && matchesDateRange;
  });
}

}
