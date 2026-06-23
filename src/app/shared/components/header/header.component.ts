import { Component } from '@angular/core';
import { Observable } from 'rxjs';
import { AuthService } from '../../../core/services/auth.service';
import { UsuarioLogado } from '../../../core/models/auth.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent {
  readonly usuario$: Observable<UsuarioLogado | null>;
  menuAberto = false;

  constructor(
    private readonly auth: AuthService,
    private readonly router: Router
  ) {
    this.usuario$ = this.auth.usuario$;
  }

  sair(): void {
    this.auth.logout();
    this.menuAberto = false;
    this.router.navigate(['/']);
  }

  alternarMenu(): void {
    this.menuAberto = !this.menuAberto;
  }

  fecharMenu(): void {
    this.menuAberto = false;
  }
}
