import { Component, EventEmitter, Input, Output } from '@angular/core';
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
  @Input() mostrarPropietario = false;
  @Output() editar = new EventEmitter<TareaDto>();
  @Output() eliminar = new EventEmitter<number>();
  @Output() completar = new EventEmitter<number>();
  @Output() cancelar = new EventEmitter<number>();
  @Output() reabrir = new EventEmitter<number>();

  /** ¿La tarea es de tipo urgente? Considera ambos nombres por compatibilidad. */
  get esUrgente(): boolean {
    const tipo = (this.tarea?.tipoTarea ?? '').toLowerCase();
    return tipo === 'urgente' || tipo === 'tareaurgente';
  }

  /** ¿Está en un estado terminal (completada/cancelada/vencida)? */
  get esTerminal(): boolean {
    const e = this.tarea?.estado;
    return e === EstadoTarea.Completada
        || e === EstadoTarea.Cancelada
        || e === EstadoTarea.Vencida;
  }

  onEditar() {
    this.editar.emit(this.tarea);
  }

  onEliminar() {
    if (this.tarea.id != null && confirm('¿Eliminar permanentemente esta tarea?')) {
      this.eliminar.emit(this.tarea.id);
    }
  }

  onCompletar() {
    if (this.tarea.id != null) this.completar.emit(this.tarea.id);
  }

  onCancelar() {
    if (this.tarea.id != null && confirm('¿Descartar esta tarea? Pasará a hechizos rotos.')) {
      this.cancelar.emit(this.tarea.id);
    }
  }

  onReabrir() {
    if (this.tarea.id != null) this.reabrir.emit(this.tarea.id);
  }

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
      'Simple':         '✦',
      'TareaSimple':    '✦',
      'Pomodoro':       '⏱',
      'TareaPomodoro':  '⏱',
      'Urgente':        '⚠',
      'TareaUrgente':   '⚠',
      'Recurrente':     '⟳',
      'TareaRecurrente':'⟳',
      'ConTarea':       '⛓',
      'TareaConTarea':  '⛓',
    };
    return mapa[tipo] ?? '✦';
  }
}
