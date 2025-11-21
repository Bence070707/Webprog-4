import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError } from 'rxjs';
import { SnackbarService } from '../services/snackbar-service';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);
  const snackbar = inject(SnackbarService);
  return next(req).pipe(
    catchError(err => {
      if(err.status === 404) {
        router.navigateByUrl('/not-found');
        snackbar.error('Not found');
      }
      throw err;
    })
  );
};
