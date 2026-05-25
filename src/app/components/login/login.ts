import { Component, inject } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Route, Router } from '@angular/router';
import { AutoRespondeDTO } from '../../models/auth.model';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  private http = inject(HttpClient);
  private router = inject(Router);

  private urlApi = 'https://localhost:5001/api/auth/login';

  credenciales ={
    email: '',
    password: ''
  };

  alEntrar(){
    this.http.post<AutoRespondeDTO>(this.urlApi, this.credenciales).subscribe({
      next: (repuesta) => {
        if(typeof window !== 'undefined'){
          localStorage.setItem('token', repuesta.token);
          this.router.navigate(['/portada']);
        }
      }, error: (error) => {
        alert('Error al iniciar sesión');
        console.error('Error al iniciar sesión', error);
      }
    })
  }
 
}
