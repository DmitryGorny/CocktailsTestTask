import { Component, computed, Signal, WritableSignal } from '@angular/core';
import { MatPaginatorIntl, MatPaginatorModule, PageEvent } from '@angular/material/paginator';

import { RussianPaginatorIntl } from '@locale//locale-paginator';
import { CocktailsStore } from '@features/Cocktails/services/cocktails.store';

@Component({
  selector: 'app-paginator',
  imports: [MatPaginatorModule],
  providers: [{ provide: MatPaginatorIntl, useClass: RussianPaginatorIntl }],
  templateUrl: './paginator.component.html',
  styleUrl: './paginator.component.css',
})
export class PaginatorComponent {
    page: Signal<number> = computed(() => this.paginationStore.currentPage())
    size: Signal<number> = computed(() => this.paginationStore.currentPageSize())
    totalCount: Signal<number> = computed(() => this.paginationStore.totalCount())

    constructor(private paginationStore: CocktailsStore) {}

    onPageChange(event: PageEvent) {
      this.paginationStore.setPage(event.pageIndex, event.pageSize)
      this.paginationStore.setTotalCount(event.length)
    }
}
