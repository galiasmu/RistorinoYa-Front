import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { IRecomendacion } from '../api/models/i-recomendacion';
import { ClientesResource } from '../api/resources/clientes-resource';

export const recomendacionesResolver: ResolveFn<IRecomendacion[]> = (route, state) => {
  return inject(ClientesResource).getRecomendaciones();
};
