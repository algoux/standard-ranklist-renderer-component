import 'zone.js';
import '@angular/compiler';
import '@algoux/standard-ranklist-renderer-component-styles';
import { bootstrapApplication } from '@angular/platform-browser';

import demoData from '../../../dev/demo';
import { AppComponent, PREVIEW_RANKLIST } from './app.component';
import './style.css';

bootstrapApplication(AppComponent, { providers: [{ provide: PREVIEW_RANKLIST, useValue: demoData }] }).catch((error) => console.error(error));
