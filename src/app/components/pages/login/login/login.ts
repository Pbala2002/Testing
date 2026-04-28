import { Component } from '@angular/core';
import { Otp } from '../../otp/otp/otp';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-login',
  imports: [Otp, ReactiveFormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  empForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.empForm = this.fb.group({
      empname: ['',[Validators.required,Validators.minLength(4)]],
      address: ['']
    })
  }


  createUser() {

  }

  getempData: any[] = [];

  loadUser() {

  }
}
