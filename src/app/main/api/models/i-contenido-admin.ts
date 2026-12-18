// Modelo de una promo con texto de IA: pantalla de contenidos del admin
export interface IContenidoAdmin {
  nroRestaurante: number;
  razonSocial: string;
  nomSucursal: string | null;
  nroContenido: number;
  codIdioma: string;
  contenidoAPublicar: string;
  contenidoPromocional: string;
  fechaIniVigencia: string;
  fechaFinVigencia: string;
}
