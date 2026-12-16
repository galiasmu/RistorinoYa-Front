import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../../core/services/auth-service';

// Las pantallas de administración solo las ve un usuario con rol ADMIN
export const adminGuard: CanActivateFn = (route, state) => {
  const auth = inject(AuthService);
  if (auth.esAdmin()) {
    return true;
  }
  return auth.logueado()
    ? inject(Router).createUrlTree(['/'])
    : inject(Router).createUrlTree(['/login'], { queryParams: { returnUrl: state.url } });
};
