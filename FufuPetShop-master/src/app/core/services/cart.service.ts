import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs'; 

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartItems: any[] = [];
  private cartCountSubject: BehaviorSubject<number> = new BehaviorSubject<number>(0);

  constructor() {
    const storedCart = localStorage.getItem('cart');
    if (storedCart) {
      this.cartItems = JSON.parse(storedCart);
      this.cartCountSubject.next(this.getCartCount());
    }
  }

  addToCart(product: any) {
  const existingProduct = this.cartItems.find(item => item.id === product.id);

  if (existingProduct) {
    existingProduct.quantity += 1;
  } else {
    const newProduct = { ...product, quantity: 1 };
    this.cartItems.push(newProduct);
  }

  this.saveCartToLocalStorage(); 
  console.log('Producto añadido con éxito al carrito', this.cartItems);

  this.cartCountSubject.next(this.getCartCount());
}

  getCartItems() {
    return this.cartItems;
  }

  getCartCount(): number {
    return this.cartItems.reduce((acc, item) => acc + item.quantity, 0);
  }

  getCartItemCount(): number {
    return this.cartItems.length;
  }

  getCartCountObservable() {
    return this.cartCountSubject.asObservable();
  }

  clearCart() {
    this.cartItems = [];
    this.saveCartToLocalStorage(); 
    this.cartCountSubject.next(this.getCartCount());
  }

  private saveCartToLocalStorage() {
  localStorage.setItem('cart', JSON.stringify(this.cartItems));
  console.log('Carrito guardado en localStorage:', this.cartItems);
  }

  updateCartItem(updatedItem: any) {
  const index = this.cartItems.findIndex(item => item.id === updatedItem.id);
  if (index !== -1) {
    this.cartItems[index] = updatedItem;
    this.saveCartToLocalStorage();
    this.cartCountSubject.next(this.getCartCount());
  }
  }

  removeFromCart(itemToRemove: any) {
    this.cartItems = this.cartItems.filter(item => item.id !== itemToRemove.id);
    this.saveCartToLocalStorage();
    this.cartCountSubject.next(this.getCartCount());
  }
}

