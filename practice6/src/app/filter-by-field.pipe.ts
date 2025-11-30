import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'filterByField',
  standalone: true,
  pure: true
})
export class FilterByFieldPipe implements PipeTransform {
  transform(array: any[], field: string, search: string): any[] {
    if (!array || !search) return array;

    search = search.toLowerCase();

    return array.filter(item =>
      item[field].toLowerCase().includes(search)
    );
  }
}
