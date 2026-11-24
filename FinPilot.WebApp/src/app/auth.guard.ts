import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = () => {
  const token = localStorage.getItem('finpilot-token');

  if (token) {
    return true;
  }

  inject(Router).navigateByUrl('/login');
  return false;
};
