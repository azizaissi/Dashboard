import { enableProdMode } from '@angular/core';
import { renderModule } from '@angular/platform-server';
import { AppModule } from './app/app.module';
import { environment } from './environments/environment';

if (environment.production) {
  enableProdMode();
}

export async function bootstrap(document: string, url: string): Promise<string> {
  return renderModule(AppModule, {
    document,
    url,
  });
}

export { AppModule };