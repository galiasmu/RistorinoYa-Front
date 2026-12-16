import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { IRegla } from '../api/models/i-regla';
import { ReglasResource } from '../api/resources/reglas-resource';

export const reglasResolver: ResolveFn<IRegla[]> = (route, state) => {
  return inject(ReglasResource).getReglas();
};
