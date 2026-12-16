import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { IRestauranteAdmin } from '../api/models/i-restaurante-admin';
import { AdminRestaurantesResource } from '../api/resources/admin-restaurantes-resource';

export const restaurantesAdminResolver: ResolveFn<IRestauranteAdmin[]> = (route, state) => {
  return inject(AdminRestaurantesResource).getRestaurantes();
};
