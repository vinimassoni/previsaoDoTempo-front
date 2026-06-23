import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { BuscaComponent } from './features/busca/busca.component';
import { FavoritosComponent } from './features/favoritos/favoritos.component';
import { LoginComponent } from './features/auth/login/login.component';
import { RegistroComponent } from './features/auth/registro/registro.component';
import { authGuard } from './core/guards/auth.guard';

const routes: Routes = [
  { path: '', component: BuscaComponent, title: 'Busca climática' },
  {
    path: 'favoritos',
    component: FavoritosComponent,
    canActivate: [authGuard],
    title: 'Favoritos',
  },
  { path: 'login', component: LoginComponent, title: 'Entrar' },
  { path: 'registro', component: RegistroComponent, title: 'Criar conta' },
  { path: '**', redirectTo: '' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
