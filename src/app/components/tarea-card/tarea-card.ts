import { Component, Input } from '@angular/core';
import { EstadoTarea, TareaDto } from '../../models/tarea.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-tarea-card',
  imports: [CommonModule],
  templateUrl: './tarea-card.html',
  styleUrl: './tarea-card.css',
})


export class TareaCard {
  @Input() tarea!: TareaDto;


  getBadgeClass(estado: EstadoTarea): string {

    const mapa: Record<EstadoTarea, string> = {

      [EstadoTarea.Pendiente]: 'badge-pendiente',
      [EstadoTarea.EnProgreso]: 'badge-progreso',
      [EstadoTarea.Completada]: 'badge-completado',
      [EstadoTarea.Urgente]: 'badge-urgente',
      [EstadoTarea.Cancelada]: 'badge-cancelada',
      [EstadoTarea.Vencida]: 'badge-vencida',
    };
    return mapa[estado] ?? '';
  }

  getTipoIcono(tipo: string): string {
    const mapa: Record<string, string> = {
      'Simple':      '✦',
      'Pomodoro':    '⏱',
      'Urgente':     '⚠',
      'Recurrente':  '⟳',
      'ConTarea':    '⛓',
    };
    return mapa[tipo] ?? '✦';
    
  }
}


