import { bootstrapApplication, provideClientHydration } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';
import { mergeApplicationConfig } from '@angular/core';

const clientConfig = mergeApplicationConfig(appConfig, {
  providers: [provideClientHydration()]
});

bootstrapApplication(AppComponent, clientConfig)
  .catch((err) => console.error(err));