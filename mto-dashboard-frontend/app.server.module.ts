// src/app/app.server.module.ts
import { NgModule } from '@angular/core';
import { ServerModule } from '@angular/platform-server';

// Correct path when app.server.module.ts is outside src/
import { AppModule } from './src/app/app.module';
import { AppComponent } from './src/app/app.component';

@NgModule({
  imports: [
    AppModule,
    ServerModule
  ],
  bootstrap: [AppComponent],
})
export class AppServerModule {}
