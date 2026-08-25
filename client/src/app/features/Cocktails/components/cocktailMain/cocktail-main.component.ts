import { Component } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

import { PaginatorComponent } from '@shared/paginator/paginator.component';
import { FiltrationComponent } from '@cocktails/components/filtration/filtration.component';

@Component({
  selector: 'app-cocktail-main',
  imports: [RouterLink, RouterOutlet, RouterLinkActive, PaginatorComponent, FiltrationComponent],
  templateUrl: './cocktail-main.component.html',
  styleUrl: './cocktail-main.component.css',
  standalone: true
})
export class CocktailMainComponent {}
