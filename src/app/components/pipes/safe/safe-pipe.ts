import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'safe'
})
export class SafePipe implements PipeTransform {

 transform(value: any): string {
    return value ? value : 'N/A';
  }

}
