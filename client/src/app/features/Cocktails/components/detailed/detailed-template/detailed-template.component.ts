import { Component, computed, effect, OnDestroy, OnInit, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import {MatIconModule} from '@angular/material/icon';
import {MatButtonModule} from '@angular/material/button';
import { MatDialog } from '@angular/material/dialog';

import { CocktailsService } from '@cocktails/services/cocktails.service';
import { DetailedHeader } from '@cocktails/components/detailed/detailed-header/detailed-header';
import { DetailedSteps } from '@cocktails/components/detailed/detailed-steps/detailed-steps';
import { DetailedMode } from '@cocktails/models/DetailedMode';
import { CocktailBuilder } from '@cocktails/services/cocktail-builder.service';
import { SucessDialogComponent } from '@shared//sucess-dilaog/sucess-dialog.component/sucess-dialog.component';
import { CocktailsStore } from '@cocktails/services/cocktails.store';

@Component({
  selector: 'app-detailed-template',
  imports: [DetailedHeader, DetailedSteps, MatIconModule, MatButtonModule],
  templateUrl: './detailed-template.component.html',
  styleUrl: './detailed-template.component.css',
})
export class DetailedTemplateComponent implements OnInit, OnDestroy{
  private id: number = 0

  detailedMode: DetailedMode = DetailedMode.Read
  DetailedMode = DetailedMode;

  cocktailCard = signal<CocktailCard | null>(null);

  wasSaved = computed(() => this.cocktailStore.wasSaved())

  constructor(
    private cocktailsService: CocktailsService,
    private activateRoute: ActivatedRoute,
    private router: Router,
    private cocktailBuilder: CocktailBuilder,
    private dialog: MatDialog,
    private cocktailStore: CocktailsStore
  ) {
     activateRoute.params.pipe(takeUntilDestroyed()).subscribe(params=> {
      this.id=params["id"]
      this.detailedMode = params["detailedMode"] as DetailedMode
    });

   effect(() => {
      const steps = this.cocktailBuilder.reorderedSteps();
      this.cocktailCard.update((current) => {
        if (!current) return current;
        return {
          ...current,
          recipe: { ...current.recipe, steps }
        };
      });
    });
  }

  ngOnInit(): void {
    if(this.detailedMode !== DetailedMode.Create) {
      this.cocktailsService.GetCard(this.id).subscribe({
        next: (card: CocktailCard) => {
          this.cocktailCard.set(card)
        }
      })
    } else {
      this.cocktailCard.set({
        id: 0,
        name: "",
        creationTime: "",
        description: "",
        imageBase64: undefined,
        taste: "",
        recipe: {
          steps: []
        },
      })
    }
  }

  ngOnDestroy(): void {
    this.cocktailBuilder.clear()
  }

  onHomeClick() {
    this.router.navigate([''])
  }

  addStep() {
    const currentSteps = this.cocktailCard()?.recipe.steps ?? [];
    const nextOrder = currentSteps.length > 0
      ? Math.max(...currentSteps.map(s => s.order)) + 1
      : 1;

    const newStep: Step = { order: nextOrder, text: "", imageBase64: "" };

    this.cocktailCard.update((card) => ({
      ...card!,
      recipe: {
        ...card!.recipe,
        steps: [...card!.recipe.steps, newStep]
      }
    }));
  }

  save() {
    const cocktail = this.cocktailBuilder.build()
    switch(this.detailedMode) {
      case DetailedMode.Create:
        this.cocktailsService.Create(cocktail).subscribe()
        this.showSuccessDialog(`Коктейль ${cocktail.cocktail.name} успешно создан`)
        this.cocktailStore.setWasSaved(true)
        break;
      case DetailedMode.Update:
        this.cocktailsService.Update(cocktail.cocktail.id, cocktail).subscribe()
        this.showSuccessDialog(`Коктейль ${cocktail.cocktail.name} успешно обновлен`)
        this.cocktailStore.setWasSaved(true)
        break;
    }
  }

  private showSuccessDialog(message: string): void {
    this.dialog.open(SucessDialogComponent, {
      data: { message }
    });
  }
} 
