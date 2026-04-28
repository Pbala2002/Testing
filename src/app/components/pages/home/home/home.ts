import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-home',
  imports: [CommonModule,FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {

  activetab: string = 'user';

  ngOnInit(): void {
    this.loaduser();

  }


  ontabClick(tabName: any) {
    this.activetab = tabName;

    switch (tabName) {
      case 'user':
        this.loaduser();
        break;

      case 'role':
        this.loadrole();
        break;

      case 'loc':
        this.loadloc();
        break;
    }
  }
  loadrole() {

  }

  loaduser() {

  }
  loadloc() {

  }


name:string="";

enterName(data:string){
this.name=data;
}

name1:string="";
}
