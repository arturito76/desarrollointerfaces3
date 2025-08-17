import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import Swal from 'sweetalert2';




@Component({
  selector: 'app-payment',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './payment.component.html',
  styleUrls: ['./payment.component.css']
})
export class PaymentComponent {
  private fb = inject(FormBuilder);

  paymentForm = this.fb.group({
    method: ['card', Validators.required],
    cardNumber: [''],
    expiry: [''],
    cvv: [''],
  });

  formatCardNumber(event: Event) {
    let input = (event.target as HTMLInputElement).value.replace(/\D/g, '');
    if (input.length > 16) {
      input = input.substring(0, 16);
    }
    const formatted = input.replace(/(.{4})/g, '$1 ').trim();
    this.paymentForm.get('cardNumber')?.setValue(formatted, { emitEvent: false });
  }

  pagar() {
    const metodo = this.paymentForm.value.method;
    if (metodo === 'card') {
      Swal.fire({
        icon: 'success',
        title: 'Pago con tarjeta exitoso ',
        text: 'Tu compra fue realizada con éxito.',
        confirmButtonText: 'Aceptar'
      });
    } else {
      Swal.fire({
        icon: 'success',
        title: 'Pago con PayPal exitoso ',
        text: 'Simulación de redirección a PayPal completada.',
        confirmButtonText: 'Aceptar'
      });
    }
  }
 
}
