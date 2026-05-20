import {Injectable, inject, signal} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import { TareaDto   } from '../models/tarea.model'; 
import { response } from 'express';

@Injectable({
    providedIn: 'root',
})

export class TareaService {
    private http = inject(HttpClient);
    //URL
    private apiUrl = 'https://localhost:5001/api/tareas';

    tareas = signal<TareaDto[]>([]);

    cargando = signal(false);

    error = signal<string | null>(null);

    ObtenerTates(): void {
        this.cargando.set(true);
        this.http.get<TareaDto[]>(this.apiUrl).subscribe({
            next: (response) => {
                this.tareas.set(response);
                this.cargando.set(false);
            },
            error: (error) => {
                this.error.set("Error de cargar tareas: "+ error.message);
                this.cargando.set(false);
            },
        });
    }
}