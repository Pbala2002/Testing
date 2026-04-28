import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Emp {

  private apiurl = 'http://localhost:3000/employees'

  constructor(private http:HttpClient){}

  getEmp() :Observable<any>{
    return this.http.get(`${this.apiurl}/getemp`)
  }

  createEmp(emp:string):Observable<any>{
    return this.http.post(`${this.apiurl}/addemp`,emp)
  }
  
}
