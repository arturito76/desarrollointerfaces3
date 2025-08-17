import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { catchError, Observable, throwError } from 'rxjs';
import { Customer } from '../interfaces/interfaceCustomer';

@Injectable({
  providedIn: 'root'
})
export class NewUserService {
  private apiUrl = 'http://localhost:8080/customers';
  private headers = new HttpHeaders({ 'Content-Type': 'application/json' });

  constructor(private http: HttpClient) {}

  getCustomers(): Observable<Customer[]> {
    return this.http.get<Customer[]>(this.apiUrl).pipe(
      catchError(error => {
        console.error('Error fetching customers:', error);
        return throwError(() => new Error(
          error.error?.message || 'Failed to fetch customers.'
        ));
      })
    );
  }

  createCustomer(customer: Customer): Observable<Customer> {
    return this.http.post<Customer>(this.apiUrl, customer, { headers: this.headers }).pipe(
      catchError(error => {
        console.error('Error creating customer:', error);
        return throwError(() => new Error(
          error.error?.message || 'Failed to create customer.'
        ));
      })
    );
  }

  deleteCustomer(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
      catchError(error => {
        console.error('Error deleting customer:', error);
        return throwError(() => new Error(
          error.error?.message || 'Failed to delete customer.'
        ));
      })
    );
  }

  updateCustomer(customer: Customer): Observable<Customer> {
    return this.http.put<Customer>(`${this.apiUrl}/${customer.id}`, customer, { headers: this.headers }).pipe(
      catchError(error => {
        console.error('Error updating customer:', error);
        return throwError(() => new Error(
          error.error?.message || 'Failed to update customer.'
        ));
      })
    );
  }
}


