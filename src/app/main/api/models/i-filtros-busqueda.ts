import { IPreferenciaCliente } from './i-registro';

export interface IFiltrosBusqueda {
  valoresDominio: IPreferenciaCliente[];
  barrio: string | null;
}
