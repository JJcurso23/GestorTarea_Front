import { Component, EventEmitter, Input, Output } from '@angular/core';
import { TareaDto } from '../../models/tarea.model';
import { TareaCard } from '../tarea-card/tarea-card';

@Component({
  selector: 'app-board-col',
  imports: [TareaCard],
  templateUrl: './board-col.html',
  styleUrl: './board-col.css',
})
export class BoardCol {

  @Input() titulo: string = '';
  @Input() icono: string = '✦';
  @Input() tareas: TareaDto[] = [];
  @Input() tipo: 'activa' | 'completada' | 'cancelada' = 'activa';
  @Input() mostrarPropietario = false;
  @Output() editar = new EventEmitter<TareaDto>();
  @Output() eliminar = new EventEmitter<number>();
  @Output() completar = new EventEmitter<number>();
  @Output() cancelar = new EventEmitter<number>();
  @Output() reabrir = new EventEmitter<number>();
  @Output() iniciarPomodoro = new EventEmitter<number>();
  @Output() completarSesion = new EventEmitter<number>();
}
