import { importProvidersFrom } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent, portfolioIcons } from './app/app.component';
bootstrapApplication(AppComponent, { providers: [importProvidersFrom(portfolioIcons)] }).catch(console.error);
