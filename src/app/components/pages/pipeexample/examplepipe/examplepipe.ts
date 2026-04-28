import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { SearchPipe } from '../../../pipes/search/search-pipe';
import { StatusPipe } from '../../../pipes/search/status/status-pipe';
import { SafePipe } from '../../../pipes/safe/safe-pipe';


@Component({
  selector: 'app-examplepipe',
  imports: [RouterModule, CommonModule, FormsModule, SearchPipe, StatusPipe,SafePipe],
  templateUrl: './examplepipe.html',
  styleUrl: './examplepipe.css',
})
export class Examplepipe {
  searchText: string = '';

  users = [
    {
      name: 'balakrishnan P',
      name1: 'balakrishnan P',
      name2: 'BALAKRISHNAN P',
      salary: 5000,
      joinedDate: '2026-03-17T10:30:00',
      isActive: true,
      role: 'SUPER_ADMIN',
      phone: null
    },
    {
      name: 'arun kumar',
      name1: 'arun kumar',
      name2: 'ARUNKUMAR',
      salary: 12000,
      joinedDate: '2025-12-01T08:15:00',
      isActive: false,
      role: 'EMPLOYEE',
      phone: '9876543210'
    }
  ]
}
