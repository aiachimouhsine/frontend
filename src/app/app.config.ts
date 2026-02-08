import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
// IMPORTANT: Import these two lines below
import { provideHttpClient, withFetch } from '@angular/common/http';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    // IMPORTANT: Add this line to enable HTTP requests
    provideHttpClient(withFetch()) 
  ]
};