import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Customer } from '../interfaces/interfaceCustomer';



@Injectable({
  providedIn: 'root'
})
export class UserService {
  private apiUrl = 'http://localhost:8080/customers';

  constructor(private http: HttpClient) { }

  getUsers(): Observable<Customer[]> {
   return this.http.get<Customer[]>(this.apiUrl);
  }

  deleteUser(id: number): Observable<void> {
  return this.http.delete<void>(`${this.apiUrl}/${id}`);}
}
