import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { ISucursal } from '../api/models/i-sucursal';
import { RestaurantesResource } from '../api/resources/restaurantes-resource';
import { IPlato } from '../api/models/i-plato';

export const menuResolver: ResolveFn<IPlato[]> = (route, state) => {
  return inject(RestaurantesResource).getMenu({ nroRestaurante: Number(route.params['nroRestaurante']) });
};
