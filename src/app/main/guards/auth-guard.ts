import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../../core/services/auth-service';

// Guard de sesión: sin login manda a /login con returnUrl (Mis reservas y Mi perfil)
export const authGuard: CanActivateFn = (route, state) => {
  return inject(AuthService).logueado()
    ? true
    : inject(Router).createUrlTree(['/login'], { queryParams: { returnUrl: state.url } });
};
