
import { Component, OnInit } from '@angular/core';

import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { ProductService } from '../../../../auth/product.service';
import { NewProductService, Product } from '../../../../auth/new-product.service';

@Component({
  selector: 'orders',
   standalone:true,
  imports: [CommonModule, FormsModule],
  templateUrl: './product-table.component.html',

})
export default class orders implements OnInit {  products: Product[] = [];
  myId: number = 0;
  selectedProduct: Product | null = null;
  editedProduct: Product | null = null;

  constructor(private productService: ProductService, private newProductService: NewProductService) { }

  ngOnInit(): void {
    this.productService.getProducts().subscribe(data => {
      this.products = data;
    });
  }

  addProduct(product: Product) {
    this.newProductService.createProduct(product).subscribe((data: Product) => {
      this.products.push(data); 
      
      const closeButton = document.querySelector('.btn-close') as HTMLElement;
    if (closeButton) closeButton.click();
  });
  }

  viewProduct(product: Product) {
  this.selectedProduct = product; 
  }

  editProduct(product: Product) {
    this.editedProduct = { ...product };
  }
  deleteProduct(id: number): void {
    this.newProductService.deleteProduct(id).subscribe(() => {
      this.products = this.products.filter(p => p.id !== id);
    });
  }

  updateProduct(product: Product) {
  this.newProductService.updateProduct(product).subscribe(updatedProduct => {
    const index = this.products.findIndex(p => p.id === updatedProduct.id);
    if (index !== -1) {
      this.products[index] = updatedProduct;
    }
    const closeBtn = document.getElementById('closeEditModalBtn') as HTMLElement;
    if (closeBtn) closeBtn.click();

    this.editedProduct = null;
});
}
}