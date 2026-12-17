// Modelo de un resultado de búsqueda: páginas /buscar y /filtros
export interface IResultadoBusqueda {
  nroRestaurante: number;
  razonSocial: string;
  nroSucursal: number;
  nomSucursal: string;
  calle: string;
  nroCalle: number;
  barrio: string;
  nomLocalidad: string;
  coincidencias: number;
}