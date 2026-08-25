import { Component, Input, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatIcon } from '@angular/material/icon';

import { DetailedMode } from '@cocktails/models/DetailedMode';
import { CocktailBuilder } from '@cocktails/services/cocktail-builder.service';
import { CocktailsStore } from '@cocktails/services/cocktails.store';

@Component({
  selector: 'app-detailed-header',
  imports: [MatIcon, FormsModule],
  templateUrl: './detailed-header.html',
  styleUrl: './detailed-header.css',
})
export class DetailedHeader implements OnInit {
  DetailedMode = DetailedMode

  @Input({ required: true })
  cocktailHeader: CocktailPreview = {
    id: 0,
    creationTime: "",
    name: "",
    description: "",
    taste: "",
    imageBase64: undefined,
  }

  @Input({ required: true })
  steps_number: number = 0

  @Input({ required: true })
  detailedMode: DetailedMode = DetailedMode.Read

  ngOnInit(): void {
    if(this.detailedMode != DetailedMode.Read) {
      this.cocktailHeader.creationTime = this.detailedMode == DetailedMode.Create
                                           ? new Date().toISOString() : ""
      this.cocktailBuilder.setCocktail(this.cocktailHeader)
    }
  }

  constructor(
    private cocktailBuilder: CocktailBuilder,
    private cocktailStore: CocktailsStore
  ) {}

  downloadBase64(fileName: string, base64String?: string) {
    console.log(base64String)
    if(!base64String)
      return

    const link = document.createElement('a');
    
    link.href = base64String;
    link.download = `${fileName}.png`;
    
    link.click();
    link.remove();
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];

    if (!file) {
      return;
    }

    if (!file.type.startsWith('image/')) {
      console.error('Файл должен быть изображением');
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      const base64 = reader.result as string;
      this.cocktailHeader.imageBase64 = base64;
      this.cocktailBuilder.setCocktail(this.cocktailHeader)
    };

    reader.onerror = () => {
      console.error('Ошибка чтения файла');
    };

    reader.readAsDataURL(file);

    input.value = ''; 
  }

  onFieldChange<K extends keyof CocktailPreview>(field: K, value: CocktailPreview[K]): void {
    this.cocktailHeader = { ...this.cocktailHeader, [field]: value };
    this.cocktailBuilder.setCocktail(this.cocktailHeader)
    this.cocktailStore.setWasSaved(false)
  }
}
