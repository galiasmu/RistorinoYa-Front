import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { IRestauranteAdmin } from '../api/models/i-restaurante-admin';
import { AdminRestaurantesResource } from '../api/resources/admin-restaurantes-resource';

// Resolver de restaurantes del admin: para las pantallas de restaurantes y de contenidos
export const restaurantesAdminResolver: ResolveFn<IRestauranteAdmin[]> = (route, state) => {
  return inject(AdminRestaurantesResource).getRestaurantes();
};
