import { IPreferenciaCliente } from './i-registro';

// Modelo de los filtros de búsqueda: preferencias y barrio que manda /filtros
export interface IFiltrosBusqueda {
  valoresDominio: IPreferenciaCliente[];
  barrio: string | null;
}
