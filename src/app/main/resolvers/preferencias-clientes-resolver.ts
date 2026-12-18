import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { IPreferenciaCliente } from '../api/models/i-registro';
import { ClientesResource } from '../api/resources/clientes-resource';

// Resolver de las preferencias del cliente: las que ya eligió, para Mi perfil
export const preferenciasClienteResolver: ResolveFn<IPreferenciaCliente[]> = (route, state) => {
  return inject(ClientesResource).getPreferencias();
};
