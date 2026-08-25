import { AfterViewInit, Component, effect, OnInit, ViewChild } from '@angular/core';
import {MatSort, MatSortModule} from '@angular/material/sort';
import {MatTableDataSource, MatTableModule} from '@angular/material/table';
import { Router } from '@angular/router';
import { DatePipe } from '@angular/common';
import { MatIcon } from '@angular/material/icon';

import { CocktailsService } from '@cocktails/services/cocktails.service';
import { CocktailsStore } from '@cocktails/services/cocktails.store';
import { TruncatePipe } from '@cocktails/pipes/truncate-pipe';
import { DetailedMode } from '@cocktails/models/DetailedMode';


@Component({
  selector: 'app-cocktails-list-table.component',
  imports: [
    MatSort, 
    MatSortModule, 
    MatTableModule, 
    TruncatePipe, 
    DatePipe,
    MatIcon],
  templateUrl: './cocktails-list-table.component.html',
  styleUrl: './cocktails-list-table.component.css',
  standalone: true
})
export class CocktailsListTableComponent implements AfterViewInit, OnInit {
  displayedColumns: string[] = [
    'imageBase64', 
    'name',
    'description', 
    'taste', 
    'creationDate',
    'edit',
    'delete'];
  dataSource = new MatTableDataSource();

  @ViewChild(MatSort) sort!: MatSort;

  constructor(
    private cocktailsService: CocktailsService,
    private cocktailsStore: CocktailsStore,
    private router: Router
  ) {
    effect(() => {
      this.GetCocktails(this.cocktailsStore.currentPage(), this.cocktailsStore.currentPageSize())
    })

    effect(() => {
      this.applyFilters(this.cocktailsStore.filtration())
    })

    this.dataSource.filterPredicate = this.filterPredicate
  }

  private applyFilters(filtrationValues: FiltrationModel): void {
    this.dataSource.filter = JSON.stringify(filtrationValues);
  }

  private filterPredicate = (data: unknown, filter: string): boolean => {
    let model = data as CocktailPreview
    if(!model) return false

    const filtrationValues = JSON.parse(filter) as FiltrationModel;

    const matchesName = !filtrationValues.name || filtrationValues.name.length === 0 || 
                      filtrationValues.name.includes(model.name);

    const matchesDescription = !filtrationValues.description || filtrationValues.description.length === 0 || 
                             filtrationValues.description.includes(model.description);

    const matchesTaste = !filtrationValues.taste || filtrationValues.taste.length === 0 || 
                             filtrationValues.taste.includes(model.taste);
    
    let matchesDateRange = true;
    if (filtrationValues.startDate || filtrationValues.endDate) {
      const date = new Date(model.creationTime).getTime();
      const start = filtrationValues.startDate ? new Date(filtrationValues.startDate).setHours(0, 0, 0, 0) : -Infinity;
      const end = filtrationValues.endDate ? new Date(filtrationValues.endDate).setHours(23, 59, 59, 999) : Infinity;
      matchesDateRange = date >= start && date <= end;
    }

    return matchesName && matchesDescription && matchesTaste && matchesDateRange;
  }

  ngAfterViewInit() {
    this.dataSource.sort = this.sort;
  }

  ngOnInit(): void {
    this.cocktailsStore.setPage(0, 10)
  }

  openDetailedPage(row: CocktailPreview): void {
    this.router.navigate(['/detailed', row.id, 'mode', DetailedMode.Read])
  }

  onDelete(id: number) {
    this.cocktailsService.Delete(id).subscribe({
      next: () => {
        this.GetCocktails(this.cocktailsStore.currentPage(), this.cocktailsStore.currentPageSize())
      }
    })
  }

  onEdit(id: number) {
    this.router.navigate(['/detailed', id, 'mode', DetailedMode.Update])
  }

  openCreatePage() {
    this.router.navigate(['/detailed', 0, 'mode', DetailedMode.Create])
  }

  private GetCocktails(page: number, size: number): void {
    this.cocktailsService.Get(page, size).subscribe({
        next: (data: PagedResult<CocktailPreview>) => { //обработать ошибки
          this.dataSource.data = data.items
          this.cocktailsStore.setTotalCount(data.totalCount)
        }
      })
  }
}
