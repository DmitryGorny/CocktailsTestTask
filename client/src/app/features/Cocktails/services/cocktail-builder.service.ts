import { Injectable, signal } from "@angular/core";

@Injectable({
    providedIn: 'root'
})
export class CocktailBuilder {
    private cocktail: CocktailPreview = {
        id: 0,
        name: "",
        imageBase64: "",
        creationTime: "",
        description: "",
        taste: "",
    }

    private steps: Step[] = []

    reorderedSteps = signal<Step[]>([]) //отвратительно

    setCocktail(header: CocktailPreview): void {   
        this.cocktail = {
            ...this.cocktail,
            ...header
        }
    }

    createStep(step: Step): void {
        let errors: (string | undefined)[] = []
        errors.push(this.validateOrderNumber(step))
        errors.push(this.validateOrderExists(step))

        errors = errors.filter((e) => e !== undefined) as string[];
        if(errors.length > 0)
            throw new Error(errors.join(";"))

        this.steps.push(step)
    }

    updateStep(step: Step): void {
        let orderNumberError = this.validateOrderNumber(step)
        if(orderNumberError)
            throw new Error(orderNumberError)

        let i = this.steps.findIndex(s => s.order == step.order)
        this.steps[i] = step
    }

    deleteStep(step: Step): void {
        let orderNumberError = this.validateOrderNumber(step)
        if(orderNumberError)
            throw new Error(orderNumberError)

        let i = this.steps.findIndex(s => s.order == step.order)
        this.steps.splice(i, 1)

        this.steps = this.steps //Пересчитываем порядок всех шагов
                .sort((a, b) => a.order - b.order)
                .map((s, i) => ({ ...s, order: i + 1 }))
            
        this.reorderedSteps.set(this.steps);
    }

    private validateOrderExists(step: Step): string | undefined {
        const foundStep = this.steps.find(s => s.order == step.order)
        if(foundStep) return "Шаг с таким номером уже существует"
        return 
    }

    private validateOrderNumber(step: Step): string | undefined {
        if (this.steps.length == 0) return 
        //потому что if (this.steps.length == 0) return проверяет наличие Step в массиве
        const lastStep = this.steps.sort((a, b) => a.order - b.order)[this.steps.length - 1] as Step

        if(step.order - lastStep.order > 1) return "Номер шага должен быть последовательным"
        return 
    }

    build(): SaveCocktail {
        return {
            cocktail: this.cocktail,
            steps: this.steps
        }
    }

    clear() {
         this.cocktail =  {
            id: 0,
            name: "",
            imageBase64: "",
            creationTime: "",
            description: "",
            taste: "",
        }
        this.steps = []
    }
}