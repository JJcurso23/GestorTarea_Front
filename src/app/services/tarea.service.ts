import { Injectable, computed, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { TareaDto } from '../models/tarea.model';
import { AuthService } from './auth.service';
import { catchError, of, tap } from 'rxjs';

/** Payload comun para crear/editar tareas. */
export interface TareaInputDto {
    titulo: string;
    descripcion: string;
    tipoTarea: string;
    fechaLimite: Date;
    estado: string;
    /** Pomodoro: minutos por sesion */
    duracionMinutos?: number;
    /** Recurrente: dias entre repeticiones */
    intervaloDias?: number;
}

@Injectable({ providedIn: 'root' })
export class TareaService {
    private http = inject(HttpClient);
    private auth = inject(AuthService);
    private apiUrl = 'https://localhost:5001/api/tareas';

    tareas = signal<TareaDto[]>([]);
    cargando = signal(false);
    error = signal<string | null>(null);

    pendientes = computed(() =>
        this.tareas()
            .filter(t => t.estado === 'Pendiente' || t.estado === 'EnProgreso')
            .sort((a, b) =>
                new Date(a.fechaLimite).getTime() - new Date(b.fechaLimite).getTime())
    );
    completadas = computed(() =>
        this.tareas()
            .filter(t => t.estado === 'Completada')
            .sort((a, b) =>
                new Date(a.fechaLimite).getTime() - new Date(b.fechaLimite).getTime())
    );
    canceladas = computed(() =>
        this.tareas()
            .filter(t => t.estado === 'Cancelada' || t.estado === 'Vencida')
            .sort((a, b) =>
                new Date(a.fechaLimite).getTime() - new Date(b.fechaLimite).getTime())
    );

    cargarTareas(): void {
        this.cargando.set(true);
        this.http.get<any>(`${this.apiUrl}/?pagina=1&porPagina=20`).subscribe({
            next: (response) => {
                const lista = Array.isArray(response) ? response : response.items ?? [];
                this.tareas.set(lista);
                this.cargando.set(false);
            },
            error: (error) => {
                this.error.set("Error al cargar tareas: " + error.message);
                this.cargando.set(false);
            },
        });
    }

    crearTarea(dto: TareaInputDto) {
        return this.http.post(this.apiUrl, dto, { responseType: 'text' }).pipe(
            tap(() => this.cargarTareas()),
            catchError(err => {
                console.error('Error al crear tarea:', err);
                return of(null);
            })
        );
    }

    actualizarTarea(id: number, dto: TareaInputDto) {
        return this.http.put(`${this.apiUrl}/${id}`, dto).pipe(
            tap(() => this.cargarTareas()),
            catchError(err => {
                console.error('Error al actualizar tarea:', err);
                return of(null);
            })
        );
    }

    completarTarea(id: number) {
        return this.http.post(`${this.apiUrl}/${id}/completar`, {}).pipe(
            tap(() => this.cargarTareas()),
            catchError(err => {
                console.error('Error al completar tarea:', err);
                return of(null);
            })
        );
    }

    reabrirTarea(id: number) {
        return this.http.post(`${this.apiUrl}/${id}/reabrir`, {}).pipe(
            tap(() => this.cargarTareas()),
            catchError(err => {
                console.error('Error al reabrir tarea:', err);
                return of(null);
            })
        );
    }

    cancelarTarea(id: number, motivo: string = 'Descartada por el usuario') {
        return this.http.post(`${this.apiUrl}/${id}/cancelar`, { motivo }).pipe(
            tap(() => this.cargarTareas()),
            catchError(err => {
                console.error('Error al cancelar tarea:', err);
                return of(null);
            })
        );
    }

    eliminarTarea(id: number) {
        return this.http.delete(`${this.apiUrl}/${id}`).pipe(
            tap(() => this.cargarTareas()),
            catchError(err => {
                console.error('Error al eliminar tarea:', err);
                return of(null);
            })
        );
    }

    // --- Pomodoro ---

    iniciarPomodoro(id: number) {
        return this.http.post(`${this.apiUrl}/${id}/pomodoro/iniciar`, {}).pipe(
            tap(() => this.cargarTareas()),
            catchError(err => {
                console.error('Error al iniciar pomodoro:', err);
                return of(null);
            })
        );
    }

    completarSesionPomodoro(id: number) {
        return this.http.post(`${this.apiUrl}/${id}/pomodoro/completar-sesion`, {}).pipe(
            tap(() => this.cargarTareas()),
            catchError(err => {
                console.error('Error al completar sesion pomodoro:', err);
                return of(null);
            })
        );
    }
}
