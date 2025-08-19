import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { TokenService } from '../services/token.service';

export const authGuard: CanActivateFn = (route, state) => {
  const tokenService = inject(TokenService);
  const router = inject(Router);

  if (tokenService.isLoggedIn()) {
    const requiredPerfil = route.data['perfil'];
    if (requiredPerfil) {
      const userPerfil = tokenService.getPerfilFromToken();
      if (userPerfil && userPerfil === requiredPerfil) {
        return true;
      } else {
        router.navigate(['/']);
        return false;
      }
    }
    return true;
  } else {
    router.navigate(['/login']);
    return false;
  }
};
