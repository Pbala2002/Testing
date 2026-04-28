import { CommonModule } from '@angular/common';
import { Component,Input } from '@angular/core';

@Component({
  selector: 'app-otp',
  imports: [CommonModule],
  templateUrl: './otp.html',
  styleUrl: './otp.css',
})
export class Otp {

@Input() data: any[] = [];
}
