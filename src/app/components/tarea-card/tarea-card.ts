import { Component, computed, EventEmitter, Input, OnDestroy, OnInit, Output, signal } from '@angular/core';
import { EstadoTarea, TareaDto } from '../../models/tarea.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-tarea-card',
  imports: [CommonModule],
  templateUrl: './tarea-card.html',
  styleUrl: './tarea-card.css',
})
export class TareaCard implements OnInit, OnDestroy {
  @Input() tarea!: TareaDto;
  @Input() mostrarPropietario = false;

  @Output() editar = new EventEmitter<TareaDto>();
  @Output() eliminar = new EventEmitter<number>();
  @Output() completar = new EventEmitter<number>();
  @Output() cancelar = new EventEmitter<number>();
  @Output() reabrir = new EventEmitter<number>();
  @Output() iniciarPomodoro = new EventEmitter<number>();
  @Output() completarSesion = new EventEmitter<number>();

  /** Tick cada segundo cuando el pomodoro esta activo. */
  private intervalo: any = null;
  /** Signal con el "ahora" para que el countdown reaccione. */
  ahora = signal(Date.now());

  get esUrgente(): boolean {
    const tipo = (this.tarea?.tipoTarea ?? '').toLowerCase();
    return tipo === 'urgente' || tipo === 'tareaurgente';
  }

  get esPomodoro(): boolean {
    const tipo = (this.tarea?.tipoTarea ?? '').toLowerCase();
    return tipo === 'pomodoro' || tipo === 'tareapomodoro';
  }

  get esRecurrente(): boolean {
    const tipo = (this.tarea?.tipoTarea ?? '').toLowerCase();
    return tipo === 'recurrente' || tipo === 'tarearecurrente';
  }

  get esTerminal(): boolean {
    const e = this.tarea?.estado;
    return e === EstadoTarea.Completada
        || e === EstadoTarea.Cancelada
        || e === EstadoTarea.Vencida;
  }

  /** Pomodoro: ¿hay una sesion activa? */
  get pomodoroActivo(): boolean {
    return this.esPomodoro && !!this.tarea?.tiempoFinal;
  }

  /** Segundos restantes en la sesion activa (negativo si ya termino). */
  get segundosRestantes(): number {
    if (!this.tarea?.tiempoFinal) return 0;
    const fin = new Date(this.tarea.tiempoFinal).getTime();
    return Math.max(0, Math.floor((fin - this.ahora()) / 1000));
  }

  /** Formato MM:SS. */
  get tiempoFormateado(): string {
    const s = this.segundosRestantes;
    const min = Math.floor(s / 60).toString().padStart(2, '0');
    const sec = (s % 60).toString().padStart(2, '0');
    return `${min}:${sec}`;
  }

  /** Porcentaje completado de la sesion activa (0-100). */
  get porcentajeProgreso(): number {
    if (!this.tarea?.tiempoInit || !this.tarea?.tiempoFinal) return 0;
    const ini = new Date(this.tarea.tiempoInit).getTime();
    const fin = new Date(this.tarea.tiempoFinal).getTime();
    const total = fin - ini;
    if (total <= 0) return 100;
    const transcurrido = this.ahora() - ini;
    return Math.min(100, Math.max(0, (transcurrido / total) * 100));
  }

  /** Ha terminado el countdown y el usuario aun no ha confirmado la sesion. */
  get sesionTerminada(): boolean {
    return this.pomodoroActivo && this.segundosRestantes === 0;
  }

  ngOnInit() {
    // Solo arrancamos el reloj si la tarjeta tiene un pomodoro corriendo.
    if (this.pomodoroActivo) {
      this.intervalo = setInterval(() => this.ahora.set(Date.now()), 1000);
    }
  }

  ngOnDestroy() {
    if (this.intervalo) clearInterval(this.intervalo);
  }

  onEditar() { this.editar.emit(this.tarea); }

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

  onIniciarPomodoro() {
    if (this.tarea.id != null) this.iniciarPomodoro.emit(this.tarea.id);
  }

  onCompletarSesion() {
    if (this.tarea.id != null) this.completarSesion.emit(this.tarea.id);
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
