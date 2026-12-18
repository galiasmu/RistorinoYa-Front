// Modelo de un restaurante: lista, ficha y favoritos
export interface IRestaurante {
  nroRestaurante: number;
  razonSocial: string;
  cuit: string;
  descripcion: string | null;
}
