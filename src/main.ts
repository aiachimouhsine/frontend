import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app';  // ✅ matches exported class

bootstrapApplication(AppComponent)
  .catch(err => console.error(err));
