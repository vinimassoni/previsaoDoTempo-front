import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { IconeClimaComponent } from './shared/components/icone-clima/icone-clima.component';
import { CardPrevisaoComponent } from './shared/components/card-previsao/card-previsao.component';
import { HeaderComponent } from './shared/components/header/header.component';
import { ToastComponent } from './shared/components/toast/toast.component';
import { LoginComponent } from './features/auth/login/login.component';
import { RegistroComponent } from './features/auth/registro/registro.component';
import { BuscaComponent } from './features/busca/busca.component';
import { FavoritosComponent } from './features/favoritos/favoritos.component';
import { authInterceptorProvider } from './core/interceptors/auth-interceptor.provider';

@NgModule({
  declarations: [
    AppComponent,
    IconeClimaComponent,
    CardPrevisaoComponent,
    HeaderComponent,
    ToastComponent,
    LoginComponent,
    RegistroComponent,
    BuscaComponent,
    FavoritosComponent,
  ],
  imports: [
    BrowserModule,
    CommonModule,
    RouterModule,
    AppRoutingModule,
    HttpClientModule,
    ReactiveFormsModule,
  ],
  providers: [authInterceptorProvider],
  bootstrap: [AppComponent],
})
export class AppModule {}
