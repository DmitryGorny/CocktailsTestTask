import { Component, computed, OnInit, Signal } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import {MatSelectModule} from '@angular/material/select';
import { MatDatepickerInputEvent, MatDatepickerModule } from '@angular/material/datepicker';
import { MAT_DATE_LOCALE, MatNativeDateModule } from '@angular/material/core';
import { MatInputModule } from '@angular/material/input';
import { exhaustMap, Subject } from 'rxjs';
import { MatIcon } from '@angular/material/icon';

import { CocktailsService } from '@cocktails/services/cocktails.service';
import { CocktailsStore } from '@cocktails/services/cocktails.store';


@Component({
  selector: 'app-filtration',
  imports: [
    MatFormFieldModule, 
    MatSelectModule, 
    FormsModule, 
    ReactiveFormsModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatFormFieldModule,
    MatInputModule,
    MatIcon],
  providers: [
    { provide: MAT_DATE_LOCALE, useValue: 'ru-RU' }
  ],
  templateUrl: './filtration.component.html',
  styleUrl: './filtration.component.css',
})
export class FiltrationComponent implements OnInit{
  totalCount: Signal<number> = computed(() => this.cocktailsStore.totalCount())
  private cocktails: CocktailPreview[] = []

  public loadCocktails$ = new Subject<void>(); 

  filtrationModel: FiltrationModel = {
    name: [],
    description: [],
    taste: [],
    startDate: undefined,
    endDate: undefined
  }

  constructor(
    private cocktailsService: CocktailsService,
    private cocktailsStore: CocktailsStore
  ) {}

  ngOnInit(): void {
    this.loadCocktails$.pipe(
      exhaustMap(() => {
        return this.cocktailsService.Get(0, this.totalCount())
      })
    ).subscribe({
      next: (result: PagedResult<CocktailPreview>) => {
         this.cocktails = result.items
      }
    })
  }

  getFilterValues(propertyName: string): (string | number)[] {
    if(this.cocktails.length == 0) {
      if (this.totalCount() === 0) return []
      
      this.loadCocktails$.next()
    }

    let filterValues = this.cocktails.map(c => c[propertyName as keyof CocktailPreview])

    if (filterValues.some(v => !v)) 
      return []

    return [...new Set(filterValues)] as (string | number)[] //проверкой все undefined должны быть убраны 
  }

  valueChanged(value: string[] & number[] & Date, propertyName: string) {
    this.filtrationModel[propertyName as keyof FiltrationModel] = value
  }

  applyFilter(): void {
    this.cocktailsStore.setFiltration(this.filtrationModel)
  }

  onStartDate(event: MatDatepickerInputEvent<Date>) {
    this.filtrationModel.startDate = event.value ?? undefined;
    this.applyFilter()
  }

  onEndDate(event: MatDatepickerInputEvent<Date>) {
    this.filtrationModel.endDate = event.value ?? undefined;
    this.applyFilter()
  }
  
  resetFilters() {
    this.filtrationModel = {
      name: [],
      description: [],
      taste: [],
      startDate: undefined,
      endDate: undefined
    }
    this.applyFilter()
  }

}
