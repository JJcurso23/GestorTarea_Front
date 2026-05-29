import { HttpInterceptorFn } from "@angular/common/http";
import { inject, PLATFORM_ID } from "@angular/core";
import { isPlatformBrowser } from "@angular/common";
import { AuthService } from "../services/auth.service";

export const authInterceptor: HttpInterceptorFn = (req, next) => {
    const auth = inject(AuthService);
    const platformId = inject(PLATFORM_ID);

    if (!isPlatformBrowser(platformId)) {
        return next(req);
    }

    const token = auth.getToken() ?? localStorage.getItem('token');

    if (token) {
        // Si el token está vencido, limpia sesión y deja pasar sin token
        if (auth.tokenEstaVencido()) {
            auth.logout();
            return next(req);
        }

        const authReq = req.clone({
            setHeaders: { Authorization: `Bearer ${token}` }
        });
        return next(authReq);
    }

    return next(req);
};