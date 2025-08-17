import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../../../../core/services/cart.service';

@Component({
    selector: 'app-gallery',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './gallery.component.html',
    styleUrl: './gallery.component.css'
})
export class GalleryComponent {
  products = [
  {
    id: 1,
    title: "Rascador Deluxe",
    description: "Rascador multiusos para gatos, ideal para mantener sus uñas sanas y evitar destrozos en el hogar.",
    category: "accesorios",
    price: 59.90,
    discountPercentage: 8.26,
    rating: 3.26,
    stock: 25,
    tags: ["accesorios", "gato"],
    brand: "Catify",
    sku: "CAT-CAT-001",
    weight: 8,
    dimensions: { width: 13.35, height: 27.67, depth: 22.6 },
    warrantyInformation: "1 year warranty",
    shippingInformation: "Ships in 2-4 business days",
    availabilityStatus: "In Stock",
    reviews: [],
    returnPolicy: "7 days return policy",
    minimumOrderQuantity: 1,
    meta: {
      createdAt: "2025-07-02T12:00:00.000Z",
      updatedAt: "2025-07-02T12:00:00.000Z",
      barcode: "1131314806577",
      qrCode: "https://cdn.dummyjson.com/public/qr-code.png"
    },
    images: ["https://http2.mlstatic.com/D_NQ_NP_856108-MLA28481873786_102018-O.webp"],
    thumbnail: "https://cdn.dummyjson.com/product-images/home/cat-scratcher/thumbnail.webp"
  },
  {
    id: 2,
    title: "Comedero Inteligente",
    description: "Comedero automático con temporizador, con aplicación disponible en celular. Controla las porciones y mantiene la comida fresca.",
    category: "alimentación",
    price: 99.99,
    discountPercentage: 18.36,
    rating: 3.73,
    stock: 14,
    tags: ["alimentación", "gato"],
    brand: "MiauTech",
    sku: "CAT-MIA-002",
    weight: 6,
    dimensions: { width: 23.58, height: 11.9, depth: 20.67 },
    warrantyInformation: "1 year warranty",
    shippingInformation: "Ships in 2-4 business days",
    availabilityStatus: "In Stock",
    reviews: [],
    returnPolicy: "7 days return policy",
    minimumOrderQuantity: 1,
    meta: {
      createdAt: "2025-07-02T12:00:00.000Z",
      updatedAt: "2025-07-02T12:00:00.000Z",
      barcode: "2329294500611",
      qrCode: "https://cdn.dummyjson.com/public/qr-code.png"
    },
    images: ["https://catit.es/cdn/shop/files/pxhjdwdlg4z0ebfol6ye.jpg?v=1699537254"],
    thumbnail: "https://cdn.dummyjson.com/product-images/home/cat-feeder/thumbnail.webp"
  },
  {
    id: 3,
    title: "Cama Suave Antiestrés",
    description: "Cama redonda de felpa que brinda confort y seguridad a tu gato. Lavable y antideslizante para que tu minimo duerma plácidamente.",
    category: "hogar",
    price: 60.00,
    discountPercentage: 9.64,
    rating: 4.36,
    stock: 30,
    tags: ["hogar", "gato"],
    brand: "PawPillow",
    sku: "CAT-PAW-003",
    weight: 8,
    dimensions: { width: 21.05, height: 12.05, depth: 13.49 },
    warrantyInformation: "1 year warranty",
    shippingInformation: "Ships in 2-4 business days",
    availabilityStatus: "In Stock",
    reviews: [],
    returnPolicy: "7 days return policy",
    minimumOrderQuantity: 1,
    meta: {
      createdAt: "2025-07-02T12:00:00.000Z",
      updatedAt: "2025-07-02T12:00:00.000Z",
      barcode: "7959973490451",
      qrCode: "https://cdn.dummyjson.com/public/qr-code.png"
    },
    images: ["https://www.superpet.pe/on/demandware.static/-/Sites-SuperPet-master-catalog/default/dwe4ca59e7/images/MD007995-2.jpg"],
    thumbnail: "https://cdn.dummyjson.com/product-images/home/cat-bed/thumbnail.webp"
  },
  {
    id: 4,
    title: "Pelota con Plumas",
    description: "Juguete interactivo con plumas que estimula el instinto cazador de tu gato.",
    category: "juguetes",
    price: 20.00,
    discountPercentage: 18.58,
    rating: 3.39,
    stock: 120,
    tags: ["juguetes", "gato"],
    brand: "HappyTail",
    sku: "CAT-HAP-004",
    weight: 5,
    dimensions: { width: 28.39, height: 11.12, depth: 24.58 },
    warrantyInformation: "1 year warranty",
    shippingInformation: "Ships in 2-4 business days",
    availabilityStatus: "In Stock",
    reviews: [],
    returnPolicy: "7 days return policy",
    minimumOrderQuantity: 1,
    meta: {
      createdAt: "2025-07-02T12:00:00.000Z",
      updatedAt: "2025-07-02T12:00:00.000Z",
      barcode: "4662498658018",
      qrCode: "https://cdn.dummyjson.com/public/qr-code.png"
    },
    images: ["https://www.petmate.com/cdn/shop/files/0471096.BLACK_WHITE.jpg?v=1701975149"],
    thumbnail: "https://cdn.dummyjson.com/product-images/home/cat-toy/thumbnail.webp"
  },
  {
    id: 5,
    title: "Transportadora Plegable",
    description: "Transportadora liviana y resistente para viajes cómodos y seguros.",
    category: "viajes",
    price: 220.90,
    discountPercentage: 8.6,
    rating: 3.44,
    stock: 8,
    tags: ["viajes", "gato"],
    brand: "CatGo",
    sku: "CAT-CAT-005",
    weight: 3,
    dimensions: { width: 15.88, height: 18.27, depth: 12.14 },
    warrantyInformation: "1 year warranty",
    shippingInformation: "Ships in 2-4 business days",
    availabilityStatus: "In Stock",
    reviews: [],
    returnPolicy: "7 days return policy",
    minimumOrderQuantity: 1,
    meta: {
      createdAt: "2025-07-02T12:00:00.000Z",
      updatedAt: "2025-07-02T12:00:00.000Z",
      barcode: "6718210608253",
      qrCode: "https://cdn.dummyjson.com/public/qr-code.png"
    },
    images: ["https://m.media-amazon.com/images/I/71QydN8EkJL.jpg"],
    thumbnail: "https://cdn.dummyjson.com/product-images/home/cat-carrier/thumbnail.webp"
  }
];  


constructor(private cartService: CartService) {}

 ngOnInit() {
    console.log(this.products);
  }

  addToCart(product: any) {
  this.cartService.addToCart(product);

  const toast = document.getElementById('toast');
  const message = document.getElementById('toast-message');
  if (toast && message) {
    message.innerText = `${product.title} añadido al carrito`; 
    toast.className = 'toast show'; 

    setTimeout(() => {
      toast.className = toast.className.replace('show', '');
    }, 4000);
  }
}
}
