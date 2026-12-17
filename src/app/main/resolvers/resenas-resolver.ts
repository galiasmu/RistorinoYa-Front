import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { RestaurantesResource } from '../api/resources/restaurantes-resource';
import { IResena } from '../api/models/i-resena';

export const resenasResolver: ResolveFn<IResena[]> = (route, state) => {
  return inject(RestaurantesResource).getResenas({ nroRestaurante: Number(route.params['nroRestaurante']) });
};
