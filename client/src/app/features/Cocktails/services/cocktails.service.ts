import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';

import { environment } from '../../../../environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class CocktailsService {
  private url = `${environment.apiUrl}/Cocktails`

  constructor(private http: HttpClient) {}

  public Get(start: number, size: number): Observable<PagedResult<CocktailPreview>> {
    return this.http.get<PagedResult<CocktailPreview>>(this.url, {params: {"start": start, "size": size}})
  }

  public GetCard(id: number): Observable<CocktailCard> {
    return this.http.get<CocktailCard>(`${this.url}/${id}`)
  }

  public Delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`)
  }

  public Create(cocktail: SaveCocktail): Observable<void> {
    return this.http.post<void>(this.url, cocktail)
  }

  public Update(id: number, cocktail: SaveCocktail): Observable<void> {
    return this.http.patch<void>(`${this.url}/${id}`, cocktail)
  }
}
