import { Component, inject, signal } from '@angular/core';
import { GrimoireHeader } from '../../components/grimoire-header/grimoire-header';
import { BoardCol } from '../../components/board-col/board-col';
import { TareaService } from '../../services/tarea.service';
import { AuthService } from '../../services/auth.service';
import { TareaDto } from '../../models/tarea.model';
import { FormsModule } from '@angular/forms';

interface FormularioTarea {
  titulo: string;
  descripcion: string;
  TipoTarea: string;
  FechaLimite: string;
  Estado: string;
  DuracionMinutos: number;
  IntervaloDias: number;
}

const FORMULARIO_VACIO: FormularioTarea = {
  titulo: '',
  descripcion: '',
  TipoTarea: 'Simple',
  FechaLimite: '',
  Estado: 'Pendiente',
  DuracionMinutos: 25,
  IntervaloDias: 1,
};

@Component({
  selector: 'app-portada',
  imports: [GrimoireHeader, BoardCol, FormsModule],
  templateUrl: './portada.html',
  styleUrl: './portada.css',
})
export class Portada {
  modelAbierto = signal(false);
  modoEdicion = signal(false);
  tareaEditandoId = signal<number | null>(null);

  tareaService = inject(TareaService);
  auth = inject(AuthService);

  nuevaTarea: FormularioTarea = { ...FORMULARIO_VACIO };

  ngOnInit() {
    this.tareaService.cargarTareas();
  }

  onSubmit() {
    const dto = {
      titulo: this.nuevaTarea.titulo,
      descripcion: this.nuevaTarea.descripcion,
      tipoTarea: this.nuevaTarea.TipoTarea,
      fechaLimite: new Date(this.nuevaTarea.FechaLimite),
      estado: this.nuevaTarea.Estado,
      duracionMinutos: this.nuevaTarea.TipoTarea === 'Pomodoro' ? this.nuevaTarea.DuracionMinutos : undefined,
      intervaloDias: this.nuevaTarea.TipoTarea === 'Recurrente' ? this.nuevaTarea.IntervaloDias : undefined,
    };

    const id = this.tareaEditandoId();
    const obs = this.modoEdicion() && id != null
      ? this.tareaService.actualizarTarea(id, dto)
      : this.tareaService.crearTarea(dto);

    obs?.subscribe({
      next: () => this.cerrarModal(),
      error: (err) => console.error(err)
    });
  }

  onEditarTarea(tarea: TareaDto) {
    this.modoEdicion.set(true);
    this.tareaEditandoId.set(tarea.id ?? null);
    this.nuevaTarea = {
      titulo: tarea.titulo,
      descripcion: tarea.descripcion ?? '',
      TipoTarea: this.normalizarTipo(tarea.tipoTarea),
      FechaLimite: tarea.fechaLimite ? tarea.fechaLimite.substring(0, 10) : '',
      Estado: tarea.estado,
      DuracionMinutos: tarea.duracionMinutos ?? 25,
      IntervaloDias: tarea.intervaloDias ?? 1,
    };
    this.modelAbierto.set(true);
  }

  /** El back devuelve "TareaSimple", "TareaPomodoro"... el form usa "Simple", "Pomodoro". */
  private normalizarTipo(tipo: string): string {
    return tipo?.startsWith('Tarea') ? tipo.substring(5) : tipo;
  }

  onEliminarTarea(id: number) { this.tareaService.eliminarTarea(id).subscribe(); }
  onCompletarTarea(id: number) { this.tareaService.completarTarea(id).subscribe(); }
  onCancelarTarea(id: number) { this.tareaService.cancelarTarea(id).subscribe(); }
  onReabrirTarea(id: number) { this.tareaService.reabrirTarea(id).subscribe(); }
  onIniciarPomodoro(id: number) { this.tareaService.iniciarPomodoro(id).subscribe(); }
  onCompletarSesionPomodoro(id: number) { this.tareaService.completarSesionPomodoro(id).subscribe(); }

  nuevatarea_abrir() {
    this.modoEdicion.set(false);
    this.tareaEditandoId.set(null);
    this.nuevaTarea = { ...FORMULARIO_VACIO };
    this.modelAbierto.set(true);
  }

  nuevatarea_cerrar() { this.cerrarModal(); }

  private cerrarModal() {
    this.modelAbierto.set(false);
    this.modoEdicion.set(false);
    this.tareaEditandoId.set(null);
    this.nuevaTarea = { ...FORMULARIO_VACIO };
  }
}
