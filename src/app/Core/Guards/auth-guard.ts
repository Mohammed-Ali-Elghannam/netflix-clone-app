import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { LoginService } from '../Services/login';

export const authGuard: CanActivateFn = (route, state) => {

  const router = inject(Router);
  const loginService = inject(LoginService);
    if(!loginService.isLoggedIn){
      return router.createUrlTree(["/login"]);
    }else{
      return true;
    }
  
};
