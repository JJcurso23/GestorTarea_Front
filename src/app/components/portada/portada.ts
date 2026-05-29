import { Component, inject, signal } from '@angular/core';
import { GrimoireHeader } from '../../components/grimoire-header/grimoire-header';
import { BoardCol } from '../../components/board-col/board-col';
import { TareaService } from '../../services/tarea.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-portada',
  imports: [GrimoireHeader, BoardCol, FormsModule],
  templateUrl: './portada.html',
  styleUrl: './portada.css',
})

export class Portada {
  modelAbierto =signal(false)
  tareaService = inject(TareaService);

  nuevaTarea = {
    titulo: '',
    descripcion: '',
    TipoTarea: 'Simple',
    FechaLimite: '',
    Estado: 'Pendiente'
  };


  ngOnInit() {
    this.tareaService.cargarTareas();   // carga al entrar
  }

  onSubmit(){
    this.tareaService.crearTarea({
      titulo: this.nuevaTarea.titulo,
      descripcion: this.nuevaTarea.descripcion,
      TipoTarea: this.nuevaTarea.TipoTarea,
      FechaLimite: new Date(this.nuevaTarea.FechaLimite),
      Estado: this.nuevaTarea.Estado
    })?.subscribe({
      next: () => {
        this.nuevatarea_cerrar();
        this.nuevaTarea = {
          titulo:'', 
          descripcion: '',
          TipoTarea: 'Simple',
          FechaLimite: '',
          Estado: 'Pendiente'};
      },
      error: (err) => console.error(err)
    });
  }

  invocarHechizo(){
    console.log('¡Hechizo invocado!', this.nuevaTarea);
  }
  
  nuevatarea_abrir() {this.modelAbierto.set(true);}
  nuevatarea_cerrar() {this.modelAbierto.set(false);}
}
