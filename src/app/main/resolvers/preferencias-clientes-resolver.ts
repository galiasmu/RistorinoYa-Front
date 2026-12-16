import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { IPreferenciaCliente } from '../api/models/i-registro';
import { ClientesResource } from '../api/resources/clientes-resource';

export const preferenciasClienteResolver: ResolveFn<IPreferenciaCliente[]> = (route, state) => {
  return inject(ClientesResource).getPreferencias();
};
