import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { IContenido } from '../api/models/i-contenido';
import { ContenidosResource } from '../api/resources/contenidos-resource';

// Resolver de las promos del restaurante: las trae antes de abrir la ficha
export const contenidosRestauranteResolver: ResolveFn<IContenido[]> = (route, state) => {
  return inject(ContenidosResource).getContenidosRestaurante({ nroRestaurante: Number(route.params['nroRestaurante']) });
};
