import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { ICosto } from '../api/models/i-costo';
import { CostosResource } from '../api/resources/costos-resource';

export const costosResolver: ResolveFn<ICosto[]> = (route, state) => {
  return inject(CostosResource).getCostos();
};
