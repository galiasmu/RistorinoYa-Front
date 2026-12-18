import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { RestaurantesResource } from '../api/resources/restaurantes-resource';
import { IResena } from '../api/models/i-resena';

// Resolver de reseñas: las trae para la ficha del restaurante
export const resenasResolver: ResolveFn<IResena[]> = (route, state) => {
  return inject(RestaurantesResource).getResenas({ nroRestaurante: Number(route.params['nroRestaurante']) });
};
