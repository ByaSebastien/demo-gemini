import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { finalize } from 'rxjs';
import { LoadingService } from '../services/loading.service';
import { environment } from '../../../environments/environment';

export const geminiInterceptor: HttpInterceptorFn = (req, next) => {
    const loadingService = inject(LoadingService);
    loadingService.show();

    const reqWithApiKey = req.clone({
        setHeaders: {
            'x-goog-api-key': environment.geminiApiKey
        }
    });

    return next(reqWithApiKey).pipe(
        finalize(() => loadingService.hide())
    );
};
