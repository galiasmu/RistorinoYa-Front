import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { of } from 'rxjs';
import { IRestaurante } from '../api/models/i-restaurante';
import { ClientesResource } from '../api/resources/clientes-resource';
import { AuthService } from '../../core/services/auth-service';

// Resolver de favoritos: los trae para la ficha y Mi perfil
// Sin sesión no hay favoritos: devuelve una lista vacía sin llamar al portal
export const favoritosResolver: ResolveFn<IRestaurante[]> = (route, state) => {
  return inject(AuthService).logueado() ? inject(ClientesResource).getFavoritos() : of([]);
};
