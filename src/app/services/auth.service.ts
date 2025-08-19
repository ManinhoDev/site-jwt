import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiURL = 'http://localhost:3049/api'
  constructor(private http: HttpClient) { }

  register(user: any):Observable<any>{
    return this.http.post(`${this.apiURL}/register`, user);
  }
  login(credentials: any):Observable<any>{
    return this.http.post(`${this.apiURL}/login`, credentials)
  }

}
