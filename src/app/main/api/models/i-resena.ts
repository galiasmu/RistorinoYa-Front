// Modelos de la reseña: reseñas de la ficha y modal de reseña
export interface IResena {
  nroResena: number;
  cliente: string;
  puntaje: number;
  comentario: string | null;
  fecha: string;
}

export interface IResenaRequest {
  nroReserva?: number;
  nroPedido?: number;
  puntaje: number;
  comentario: string;
}

export interface IResenaResponse {
  nroResena: number | null;
  nroRestaurante: number;
  estado: string;
  motivo: string | null;
}
