import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { ToastService } from '../../../core/services/toast.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent {
  carregando = false;
  erro: string | null = null;

  readonly formulario = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    senha: ['', [Validators.required, Validators.minLength(6)]],
  });

  constructor(
    private readonly fb: FormBuilder,
    private readonly auth: AuthService,
    private readonly toast: ToastService,
    private readonly router: Router
  ) {}

  entrar(): void {
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }

    this.carregando = true;
    this.erro = null;

    const { email, senha } = this.formulario.getRawValue();

    this.auth.login({ Email: email!, Senha: senha! }).subscribe({
      next: (resp) => {
        this.carregando = false;
        this.toast.sucesso(`Bem-vindo(a) de volta, ${resp.nome.split(' ')[0]}!`);
        this.router.navigate(['/favoritos']);
      },
      error: (err) => {
        this.carregando = false;
        this.erro =
          err?.error?.mensagem ?? 'E-mail ou senha incorretos. Tente novamente.';
      },
    });
  }
}
