import { ApplicationConfig } from '@angular/core';
import { provideClientHydration } from '@angular/platform-browser';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { provideRouter } from '@angular/router';
import {
  EnvironmentConfig,
  provideEnvironment,
} from '@okode/ngx-multienvironment/core';
import { appRoutes } from './app.routes';

export const getAppConfig: (config: {
  env: string;
  envConfig: EnvironmentConfig;
}) => ApplicationConfig = config => ({
  providers: [
    provideRouter(appRoutes),
    provideEnvironment(config.env, config.envConfig),
    provideClientHydration(),
    provideAnimationsAsync()
  ],
});
