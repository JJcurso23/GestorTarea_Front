export enum TipoTarea {
  Simple = 'Simple',
  Pomodoro = 'Pomodoro',
  Urgente = 'Urgente',
  Recurrente = 'Recurrente',
  ConTarea = 'ConTarea',
}

export enum EstadoTarea {
  Pendiente = 'Pendiente',
  EnProgreso = 'EnProgreso',
  Completada = 'Completada',
  Urgente = 'Urgente',
  Cancelada = 'Cancelada',
  Vencida = 'Vencida',
}

export interface TareaDto {
  id?: number;
  titulo: string;
  descripcion?: string | null;
  fechaLimite: string;
  estado: EstadoTarea;
  usuarioID: number;
  /** Nombre del propietario. Solo llega cuando el rol del solicitante es admin. */
  usuarioNombre?: string | null;
  tipoTarea: TipoTarea | string;

  // --- Campos especificos opcionales ---

  /** Pomodoro: duracion de cada sesion en minutos */
  duracionMinutos?: number | null;

  /** Pomodoro: numero de sesiones completadas */
  sesiones?: number | null;

  /** Pomodoro: timestamp UTC de inicio de la sesion activa */
  tiempoInit?: string | null;

  /** Pomodoro: timestamp UTC en el que la sesion activa termina */
  tiempoFinal?: string | null;

  /** Recurrente: cada cuantos dias se regenera */
  intervaloDias?: number | null;
}
