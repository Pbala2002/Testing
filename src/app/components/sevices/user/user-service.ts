import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class UserService {

  constructor(private http:HttpClient){}


 private baseUrl = 'http://172.16.100.26:5041/api';

  createUser(user:any){
    return this.http.post(`${this.baseUrl}/User/create`,user)
  }

  getUsers():Observable<any>{
    return this.http.get(`${this.baseUrl}/User/UserSummary`)
  }
  
}
