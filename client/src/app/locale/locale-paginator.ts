import { Injectable } from '@angular/core';
import { MatPaginatorIntl } from '@angular/material/paginator';

@Injectable()
export class RussianPaginatorIntl extends MatPaginatorIntl {
  override itemsPerPageLabel = 'Элементов на странице:';
  override nextPageLabel = 'Следующая страница';
  override previousPageLabel = 'Предыдущая страница';
  override firstPageLabel = 'Первая страница';
  override lastPageLabel = 'Последняя страница';

  override getRangeLabel = (page: number, pageSize: number, length: number): string => {
    if (length === 0 || pageSize === 0) {
      return `0 из ${length}`;
    }
    const safeLength = Math.max(length, 0);
    const startIndex = page * pageSize;

    const endIndex = startIndex < safeLength ? 
      Math.min(startIndex + pageSize, safeLength) : 
      startIndex + pageSize;
    
    return `${startIndex + 1} – ${endIndex} из ${safeLength}`;
  };
}
