import { Pipe, PipeTransform } from '@angular/core';
import { formatInNumber } from '@core';

@Pipe({
  name: 'inNumber',
})
export class InNumberPipe implements PipeTransform {
  transform(value: number | null | undefined): string {
    if (value === null || value === undefined || Number.isNaN(value)) {
      return '';
    }
    return formatInNumber(value);
  }
}
