import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-user-filter',
  imports: [],
  templateUrl: './user-filter.html',
  styleUrl: './user-filter.css',
})
export class UserFilter {

  @Output() filterChange = new EventEmitter<string>();

  onSearch(value: string) {
    this.filterChange.emit(value);
  }


}
