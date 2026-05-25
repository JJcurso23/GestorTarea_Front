import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-portada',
  imports: [CommonModule, FormsModule],
  templateUrl: './portada.html',
  styleUrl: './portada.css',
})
export class Portada {
  nuevaTarea = {
    titulo: '',
    tipo: 'Tarea Simple 📜',
    fecha: ''
  };

  invocarHechizo(){
    console.log('¡Hechizo invocado!', this.nuevaTarea);
  }
}
