import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'customerRef', standalone: true })
export class CustomerProductPipe implements PipeTransform {
  transform(customerId: number | null | undefined): string {
    if (customerId == null) return 'Unassigned';
    return `Customer #${customerId}`;
  }
}
