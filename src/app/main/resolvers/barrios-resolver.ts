import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { IBarrio } from '../api/models/i-barrio';
import { CatalogoResource } from '../api/resources/catalogo-resource';

// Resolver de barrios: los trae antes de abrir /filtros
export const barriosResolver: ResolveFn<IBarrio[]> = (route, state) => {
  return inject(CatalogoResource).getBarrios();
};
