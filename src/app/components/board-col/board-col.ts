import { Component, Input } from '@angular/core';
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
}
