import { Component, EventEmitter, Output } from '@angular/core';
import { UserService } from '../../../../sevices/user/user-service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-user-create',
  imports: [FormsModule],
  templateUrl: './user-create.html',
  styleUrl: './user-create.css',
})
export class UserCreate {

  @Output() created = new EventEmitter<void>();


  constructor(private userService: UserService) { }



  userName = '';
  email = '';
  password = '';
  confirmPassword = '';
  createUser() {

    const body = {
      userName: this.userName,
      email: this.email,
      password: this.password,
      confirmPassword: this.confirmPassword
    };

    this.userService.createUser(body).subscribe({
      next: () => {
        alert('User created successfully');
        this.created.emit(); // 🔥 notify parent
      },
      error: err => {
        console.error(err);
        alert('User creation failed');
      }
    });
  }


}
