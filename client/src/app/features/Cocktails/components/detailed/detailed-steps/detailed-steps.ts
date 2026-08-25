import { AfterViewInit, ChangeDetectorRef, Component, effect, Input, OnInit, ViewChild } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { MatIcon } from '@angular/material/icon';

import { CocktailBuilder } from '@cocktails/services/cocktail-builder.service';
import { CocktailsStore } from '@cocktails/services/cocktails.store';
import { DetailedMode } from '@cocktails/models/DetailedMode';

@Component({
  selector: 'app-detailed-steps',
  imports: [FormsModule, MatIcon],
  templateUrl: './detailed-steps.html',
  styleUrl: './detailed-steps.css',
})
export class DetailedSteps implements OnInit {
  DetailedMode = DetailedMode

  @Input({ required: true })
  step: Step = {
    order: 0,
    text: "",
    imageBase64: ""
  };

  @Input({ required: true })
  detailedMode: DetailedMode = DetailedMode.Read

  errors: string[] = []

  @ViewChild('stepForm')
  stepForm!: NgForm;

  constructor(
    private cocktailBuiilder: CocktailBuilder, 
    private cdr: ChangeDetectorRef,
    protected cocktailStore: CocktailsStore) {}

  ngOnInit(): void {
    if (this.detailedMode != DetailedMode.Read) {
      this.cocktailBuiilder.createStep(this.step)
    }
  }

  downloadBase64(base64String: string, fileName: string) {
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
      this.step.imageBase64 = base64; 
      this.stepForm.form.markAsDirty()
    };

    reader.onerror = () => {
      console.error('Ошибка чтения файла');
    };

    reader.readAsDataURL(file);
    input.value = '';
  }

  onDeleteStep() {
    this.cocktailBuiilder.deleteStep(this.step)
  }
  onSaveStep() { 
    const errors = []
    if(this.step.order == 0) {
      errors.push("Номер шага обязатален для заполнения")
    }

    if(this.step.text.length == 0) {
      errors.push("Процесс приготовления должен быть описан")
    }
    
    if (errors.length > 0) {
      this.errors = errors
      return
    }

    try {
      this.cocktailBuiilder.updateStep(this.step)

      this.errors = []

      this.stepForm.form.markAsPristine()

      this.cocktailStore.setWasSaved(false)
    } catch(err: unknown) {
      let error = err as Error
      this.errors = error.message.split(";")
    }
  }
}
