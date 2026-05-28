import { Component, inject } from '@angular/core';
import { GrimoireHeader } from '../../components/grimoire-header/grimoire-header';
import { BoardCol } from '../../components/board-col/board-col';
import { TareaService } from '../../services/tarea.service';

@Component({
  selector: 'app-portada',
  imports: [GrimoireHeader, BoardCol],
  templateUrl: './portada.html',
  styleUrl: './portada.css',
})
export class Portada {
  nuevaTarea = {
    titulo: '',
    tipo: 'Tarea Simple 📜',
    fecha: ''
  };

  tareaService = inject(TareaService);

  ngOnInit() {
    this.tareaService.cargarTareas();   // carga al entrar
  }
  invocarHechizo(){
    console.log('¡Hechizo invocado!', this.nuevaTarea);
  }
}
