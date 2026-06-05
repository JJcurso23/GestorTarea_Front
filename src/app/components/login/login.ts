import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { AutoRespondeDTO } from '../../models/auth.model';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  private http = inject(HttpClient);
  private router = inject(Router);
  private authService = inject(AuthService);

  private urlApi = 'https://localhost:5001/api/auth/login';

  credenciales = {
    email: '',
    password: ''
  };

  cargando = signal(false);
  errorMensaje = signal<string | null>(null);

  alEntrar() {
    if (!this.credenciales.email || !this.credenciales.password) {
      this.errorMensaje.set('Pronuncia tu correo y palabra secreta.');
      return;
    }

    this.errorMensaje.set(null);
    this.cargando.set(true);

    this.http.post<AutoRespondeDTO>(this.urlApi, this.credenciales).subscribe({
      next: (respuesta) => {
        if (typeof window !== 'undefined') {
          this.authService.guardarToken(respuesta.token);
          this.router.navigate(['/portada']);
        }
        this.cargando.set(false);
      },
      error: (error) => {
        this.cargando.set(false);
        const msg = error?.status === 401 || error?.status === 400
          ? 'Credenciales inválidas. El grimorio te rechaza.'
          : 'No se pudo contactar con el grimorio. Inténtalo de nuevo.';
        this.errorMensaje.set(msg);
        console.error('Error al iniciar sesión', error);
      }
    });
  }
}
