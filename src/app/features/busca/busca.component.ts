import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';
import { Subject, finalize, takeUntil } from 'rxjs';
import { TempoService } from '../../core/services/tempo.service';
import { FavoritosService } from '../../core/services/favoritos.service';
import { AuthService } from '../../core/services/auth.service';
import { ToastService } from '../../core/services/toast.service';
import { PrevisaoAtual, Previsao5Dias } from '../../core/models/previsao.model';
import { Router } from '@angular/router';

const STORAGE_ULTIMA_BUSCA = 'previsaoTempo.ultimaBusca';

@Component({
  selector: 'app-busca',
  templateUrl: './busca.component.html',
  styleUrl: './busca.component.scss',
})
export class BuscaComponent implements OnInit, OnDestroy {
  readonly campoCidade = new FormControl('', {
    nonNullable: true,
    validators: [Validators.required, Validators.minLength(2)],
  });

  carregando = false;
  erro: string | null = null;
  previsaoAtual: PrevisaoAtual | null = null;
  previsao5Dias: Previsao5Dias | null = null;

  private readonly destruido$ = new Subject<void>();

  constructor(
    private readonly tempoService: TempoService,
    private readonly favoritosService: FavoritosService,
    private readonly authService: AuthService,
    private readonly toast: ToastService,
    private readonly router: Router
  ) {}

  ngOnInit(): void {
    const ultimaCidade = localStorage.getItem(STORAGE_ULTIMA_BUSCA);
    if (ultimaCidade) {
      this.campoCidade.setValue(ultimaCidade);
      this.buscar();
    }
  }

  ngOnDestroy(): void {
    this.destruido$.next();
    this.destruido$.complete();
  }

  get estaLogado(): boolean {
    return this.authService.estaLogado;
  }

  get cidadeEhFavorita(): boolean {
    return this.previsaoAtual
      ? this.favoritosService.ehFavorita(this.previsaoAtual.cidade)
      : false;
  }

  buscar(): void {
    console.log('buscar chamado');
    const cidade = this.campoCidade.value.trim();
    if (!cidade || this.campoCidade.invalid) {
      this.campoCidade.markAsTouched();
      return;
    }

    console.log(cidade)

    this.carregando = true;
    this.erro = null;
    this.previsaoAtual = null;
    this.previsao5Dias = null;

    this.tempoService
      .buscarPrevisaoAtual(cidade)
      .pipe(takeUntil(this.destruido$))
      .subscribe({
        next: (resultado) => {
          this.previsaoAtual = resultado;
          localStorage.setItem(STORAGE_ULTIMA_BUSCA, resultado.cidade);
          this.buscarPrevisao5Dias(cidade);
        },
        error: () => {
          this.carregando = false;
          this.erro = `Não encontramos a cidade "${cidade}". Verifique o nome e tente novamente.`;
        },
      });
  }

  private buscarPrevisao5Dias(cidade: string): void {
    this.tempoService
      .buscarPrevisao5Dias(cidade)
      .pipe(
        takeUntil(this.destruido$),
        finalize(() => (this.carregando = false))
      )
      .subscribe({
        next: (resultado) => (this.previsao5Dias = resultado),
        error: () => {
          this.previsao5Dias = null;
        },
      });
  }

  alternarFavorito(): void {
    if (!this.previsaoAtual) return;

    if (!this.estaLogado) {
      this.toast.mostrar('Entre na sua conta para salvar cidades favoritas.', 'info');
      this.router.navigate(['/login']);
      return;
    }

    const favoritoExistente = this.favoritosService.favoritosAtuais.find(
      (c) => c.nome.toLowerCase() === this.previsaoAtual!.cidade.toLowerCase()
    );

    if (favoritoExistente) {
      this.favoritosService.remover(favoritoExistente.id).subscribe((sucesso) => {
        if (sucesso) {
          this.toast.mostrar(`${this.previsaoAtual!.cidade} removida dos favoritos.`, 'info');
        } else {
          this.toast.erro('Não foi possível remover dos favoritos agora.');
        }
      });
      return;
    }

    this.favoritosService
      .adicionar(this.previsaoAtual.cidade, this.previsaoAtual.pais)
      .subscribe((novo) => {
        if (novo) {
          this.toast.sucesso(`${this.previsaoAtual!.cidade} adicionada aos favoritos!`);
        } else {
          this.toast.erro('Não foi possível adicionar aos favoritos agora.');
        }
      });
  }
}
