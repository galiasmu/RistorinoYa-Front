import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { IRegla } from '../api/models/i-regla';
import { ReglasResource } from '../api/resources/reglas-resource';

// Resolver de reglas: las trae antes de abrir la configuración del admin
export const reglasResolver: ResolveFn<IRegla[]> = (route, state) => {
  return inject(ReglasResource).getReglas();
};
