import { Component } from '@angular/core';
import { UserService } from '../../../../sevices/user/user-service';
import { UserFilter } from '../user-filter/user-filter';
import { UserTable } from '../user-table/user-table';
import { UserCreate } from '../user-create/user-create';

@Component({
  selector: 'app-user-page',
  imports: [UserFilter, UserTable, UserCreate],
  templateUrl: './user-page.html',
  styleUrl: './user-page.css',
})
export class UserPage {

  users: any[] = [];
  showCreate = false;

  constructor(private userService: UserService) { }

  ngOnInit() {
    this.loadUsers();
  }

  loadUsers() {
    this.userService.getUsers().subscribe(res => {
      this.users = res;
    });
  }

  openCreate() {
    this.showCreate = true;
  }

  onUserCreated() {
    this.showCreate = false;
    this.loadUsers(); // 🔥 refresh list
  }

  applyFilter(value: string) {
    console.log('Filter:', value);
  }

  onFilter(value: string) {
    console.log('Filter value:', value);
  }
}

