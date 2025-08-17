import { Component, OnInit, OnDestroy } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CartService } from '../../../../core/services/cart.service';
import { Subscription } from 'rxjs';

@Component({
    selector: 'app-header',
    standalone: true,
    imports: [RouterModule],
    templateUrl: './header.component.html',
    styleUrl: './header.component.css'
})
export class HeaderComponent {
cartCount: number = 0;
private cartCountSubscription: Subscription | null = null; 

  constructor(private cartService: CartService) {}

  ngOnInit(): void {
  this.cartCountSubscription = this.cartService.getCartCountObservable().subscribe(count => {
    console.log('Nuevo valor de carrito:', count);
    this.cartCount = count;
    });
  }

   ngOnDestroy(): void {
    if (this.cartCountSubscription) {
      this.cartCountSubscription.unsubscribe();
    }
  }

  updateCartCount() {
    this.cartCount = this.cartService.getCartCount();
  }

  
}