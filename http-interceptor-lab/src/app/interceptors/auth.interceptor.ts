import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const modifiedReq = req.clone({
    setHeaders: {
      Authorization: 'Bearer MY_TOKEN'
    }
  });

  return next(modifiedReq);
};
