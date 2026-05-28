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

  tipoTarea: TipoTarea;
}