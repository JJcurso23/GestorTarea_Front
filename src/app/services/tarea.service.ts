import {Injectable, computed, inject, signal} from '@angular/core';
import {HttpClient, HttpHeaders} from '@angular/common/http';
import { TareaDto   } from '../models/tarea.model'; 
import { AuthService } from './auth.service';
import { catchError, of, tap } from 'rxjs';
import { Token } from '@angular/compiler';
import { log } from 'console';

@Injectable({
    providedIn: 'root',
})

export class TareaService {
    private http = inject(HttpClient);
    private auth = inject(AuthService);
    //URL
    private apiUrl = 'https://localhost:5001/api/tareas';

    tareas = signal<TareaDto[]>([]);

    cargando = signal(false);

    error = signal<string | null>(null);

    pendientes = computed(() =>
        this.tareas()
        .filter(t => t.estado === 'Pendiente' || t.estado === 'EnProgreso')
        .sort((a,b) => 
            new Date(a.fechaLimite).getTime() - new Date(b.fechaLimite).getTime())
    );
    completadas = computed(() =>
        this.tareas()
        .filter(t => t.estado === 'Completada')
        .sort((a,b) => 
            new Date(a.fechaLimite).getTime() - new Date(b.fechaLimite).getTime())
    );
    canceladas = computed(() =>
        this.tareas()
        .filter(t => t.estado === 'Cancelada' || t.estado === 'Vencida')
        .sort((a,b) => 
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
                this.error.set("Error de cargar tareas: "+ error.message);
                this.cargando.set(false);
            },
        });
    }
    crearTarea(dto: { titulo: string; descripcion: string; TipoTarea: string; FechaLimite: Date; Estado: string }) {
        const token = this.auth.getToken();

        console.log('Token:', token);
        const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
        console.log('Headers:', headers);

        
        return this.http.post(this.apiUrl, dto, { headers }).pipe(
            tap(() => this.cargarTareas()),
            catchError(err => {
                console.error('Error al crear tarea:', err);
                return of(null);
            })
        );
    }
}