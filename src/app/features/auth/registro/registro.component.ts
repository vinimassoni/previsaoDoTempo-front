import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { ToastService } from '../../../core/services/toast.service';

@Component({
  selector: 'app-registro',
  templateUrl: './registro.component.html',
  styleUrl: './registro.component.scss',
})
export class RegistroComponent {
  carregando = false;
  erro: string | null = null;

  readonly formulario = this.fb.group({
    nome: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    senha: ['', [Validators.required, Validators.minLength(6)]],
  });

  constructor(
    private readonly fb: FormBuilder,
    private readonly auth: AuthService,
    private readonly toast: ToastService,
    private readonly router: Router
  ) {}

  registrar(): void {
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      return;
    }

    this.carregando = true;
    this.erro = null;

    const { nome, email, senha } = this.formulario.getRawValue();

    this.auth.registrar({ nome: nome!, email: email!, senha: senha! }).subscribe({
      next: (resp) => {
        this.carregando = false;
        this.toast.sucesso(`Conta criada! Bem-vindo(a), ${resp.nome.split(' ')[0]}.`);
        this.router.navigate(['/favoritos']);
      },
      error: (err) => {
        this.carregando = false;
        this.erro = err?.error?.mensagem ?? 'Não foi possível criar a conta. Tente novamente.';
      },
    });
  }
}
