import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { ICliente } from '../api/models/i-cliente';
import { ClientesResource } from '../api/resources/clientes-resource';

export const perfilResolver: ResolveFn<ICliente> = (route, state) => {
  return inject(ClientesResource).getPerfil();
};
