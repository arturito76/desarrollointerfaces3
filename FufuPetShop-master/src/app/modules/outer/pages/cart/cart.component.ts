import { Component, OnInit } from '@angular/core';
import { CartService } from '../../../../core/services/cart.service';
import { CommonModule } from '@angular/common'; 
import { PaymentComponent } from '../payment/payment.component';

@Component({
    selector: 'app-cart',
    standalone: true,
    
    templateUrl: './cart.component.html',
    styleUrl: './cart.component.css',
    imports: [CommonModule,PaymentComponent]
})
export class CartComponent implements OnInit {
  cartItems: any[] = [];
  total: number = 0;

  constructor(private cartService: CartService) {}

  ngOnInit(): void {
    this.loadCart();
  }

  loadCart() {
    this.cartItems = this.cartService.getCartItems();
    this.calculateTotal();
  }

  updateQuantity(item: any, change: number) {
    if (item.quantity + change >= 1) {
      item.quantity += change;
      this.cartService.updateCartItem(item);
      this.calculateTotal();
    }
  }

  removeItem(item: any) {
    this.cartService.removeFromCart(item);
    this.loadCart();
  }

  calculateTotal() {
    this.total = this.cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  }

  checkout() {
  }

  mostrarPago= false;
}