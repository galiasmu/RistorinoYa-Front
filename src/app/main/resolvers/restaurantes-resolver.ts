import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { IRestaurante } from '../api/models/i-restaurante';
import { RestaurantesResource } from '../api/resources/restaurantes-resource';

// Resolver de restaurantes: trae la lista antes de abrir /restaurantes
export const restaurantesResolver: ResolveFn<IRestaurante[]> = (route, state) => {
  return inject(RestaurantesResource).getRestaurantes();
};
