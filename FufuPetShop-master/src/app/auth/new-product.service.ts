import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { catchError, Observable, throwError } from 'rxjs';

export interface Product {
  id: number;         
  name: string;          
  description: string;       
  category: string;        
  brand: string; 
  price: number;
  stock: number;
}

@Injectable({
  providedIn: 'root'
})
export class NewProductService {
  private apiUrl = 'http://localhost:8080/products';

  constructor(private http: HttpClient) { }

  createProduct(product: Product): Observable<Product> {
    // Set request headers
    const headers = new HttpHeaders({
      'Content-Type': 'application/json'
    });
    // Make POST request with error handling
    return this.http.post<Product>(
      this.apiUrl,        // API endpoint
      product,           // Request body
      { headers }         // Request headers
    ).pipe(
      catchError(error => {
        // Log and handle errors
        console.error('Error creating product:', error);
        return throwError(() => new Error(
          error.error?.message ||
          'Failed to create product. Please try again later.'
        ));
      })
    );
  }
  deleteProduct(id: number): Observable<void> {
  return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
  updateProduct(product: Product): Observable<Product> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json'
    });
    return this.http.put<Product>(`${this.apiUrl}/${product.id}`, product, { headers });
  }

}