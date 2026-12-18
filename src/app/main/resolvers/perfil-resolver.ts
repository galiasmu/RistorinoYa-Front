import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { ICliente } from '../api/models/i-cliente';
import { ClientesResource } from '../api/resources/clientes-resource';

// Resolver del perfil: trae los datos del cliente antes de abrir Mi perfil
export const perfilResolver: ResolveFn<ICliente> = (route, state) => {
  return inject(ClientesResource).getPerfil();
};
