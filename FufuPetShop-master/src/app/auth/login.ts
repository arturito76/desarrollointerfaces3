import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from './auth.service';
import Swal from 'sweetalert2';
@Component({
  selector: 'app-login',
  templateUrl: './login.html',
  styleUrls: ["./login.css"],
  imports: [ReactiveFormsModule],
})
export default class Login {
  _formBuilder = inject(FormBuilder);

  _authService = inject(AuthService);

  form = this._formBuilder.group({
    email: this._formBuilder.control('', Validators.required),
    password: this._formBuilder.control('', Validators.required),
  });

  constructor() {
  
    Swal.fire({
      title: 'Bienvenido',
      text: 'Por favor, inicia sesión con tu cuenta',
      icon: 'info',
      confirmButtonText: 'Entendido'
    });
  }

  login() {
    if (!this.form.valid) return;

    const email = this.form.value!.email!;

    this._authService.login(email).subscribe({
      next: () => {
        Swal.fire({
          title: 'Éxito',
          text: 'Inicio de sesión correcto',
          icon: 'success',
          confirmButtonText: 'Continuar'
        });
      },
      error: () => {
        Swal.fire({
          title: 'Error',
          text: 'Credenciales incorrectas',
          icon: 'error',
          confirmButtonText: 'Intentar de nuevo'
        });
      }
    });
  }
}
