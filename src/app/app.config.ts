import { ApplicationConfig, importProvidersFrom, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { provideAnimations } from '@angular/platform-browser/animations';
import { provideToastr } from 'ngx-toastr';

import { routes } from './app.routes';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { NgxSpinnerModule } from 'ngx-spinner';
import { loadingSpinnerInterceptor } from './Core/Interceptors/loading-spinner-interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    //provideHttpClient(),
    provideHttpClient(withInterceptors([loadingSpinnerInterceptor])),
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideAnimations(),
    // importProvidersFrom(
    //   NgxSpinnerModule.forRoot({ type: 'ball-scale-multiple' })
    // ),
    provideToastr({
      timeOut: 3000,
      positionClass: 'toast-top-right',
      preventDuplicates: true,
    }),
  ]
};
