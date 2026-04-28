import { Component } from '@angular/core';
import { Child } from '../../child/child/child';
import { Emp } from '../../../sevices/emp/emp';

@Component({
  selector: 'app-parent',
  imports: [Child],
  templateUrl: './parent.html',
  styleUrl: './parent.css',
})
export class Parent {

  constructor(private empservice:Emp){

  }

employees:any[]=[];

getEmployee(){
  this.empservice.getEmp().subscribe({
    next:()=>{

    },
    error:()=>{

    }
  })

}

addEmployee(){
//   this.empservice.createEmp().subscribe({
//   next:()=>{
       
//   },
//   error:()=>{
    
//   }
// })
}

}
