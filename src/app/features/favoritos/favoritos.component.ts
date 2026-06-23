import { Component, OnDestroy, OnInit } from '@angular/core';
import { Observable, Subject, forkJoin, of, takeUntil } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { FavoritosService } from '../../core/services/favoritos.service';
import { TempoService } from '../../core/services/tempo.service';
import { ToastService } from '../../core/services/toast.service';
import { CidadeFavorita } from '../../core/models/favorito.model';
import { PrevisaoAtual } from '../../core/models/previsao.model';

interface FavoritoComClima extends CidadeFavorita {
  clima?: PrevisaoAtual;
  carregandoClima: boolean;
}

@Component({
  selector: 'app-favoritos',
  templateUrl: './favoritos.component.html',
  styleUrl: './favoritos.component.scss',
})
export class FavoritosComponent implements OnInit, OnDestroy {
  carregando = true;
  favoritos: FavoritoComClima[] = [];
  destaque$: Observable<string | null>;

  private readonly destruido$ = new Subject<void>();

  constructor(
    private readonly favoritosService: FavoritosService,
    private readonly tempoService: TempoService,
    private readonly toast: ToastService
  ) {
    this.destaque$ = this.favoritosService.destaque$;
  }

  ngOnInit(): void {
    this.carregarFavoritos();
  }

  ngOnDestroy(): void {
    this.destruido$.next();
    this.destruido$.complete();
  }

  private carregarFavoritos(): void {
    this.carregando = true;

    this.favoritosService
      .carregar()
      .pipe(takeUntil(this.destruido$))
      .subscribe((lista) => {
        this.favoritos = lista.map((cidade) => ({
          ...cidade,
          carregandoClima: true,
        }));
        this.carregando = false;
        this.carregarClimaDeCadaFavorito();
      });
  }

  private carregarClimaDeCadaFavorito(): void {
    if (!this.favoritos.length) return;

    const buscas = this.favoritos.map((fav) =>
      this.tempoService.buscarPrevisaoAtual(fav.nome).pipe(
        catchError(() => of(null))
      )
    );

    forkJoin(buscas)
      .pipe(takeUntil(this.destruido$))
      .subscribe((resultados) => {
        this.favoritos = this.favoritos.map((fav, indice) => ({
          ...fav,
          clima: resultados[indice] ?? undefined,
          carregandoClima: false,
        }));
      });
  }

  get favoritosOrdenados(): FavoritoComClima[] {
    const destaque = this.favoritosService.destaqueAtual;
    if (!destaque) return this.favoritos;

    return [...this.favoritos].sort((a, b) => {
      if (a.nome === destaque) return -1;
      if (b.nome === destaque) return 1;
      return 0;
    });
  }

  remover(favorito: FavoritoComClima): void {
    this.favoritosService.remover(favorito.id).subscribe((sucesso) => {
      if (sucesso) {
        this.favoritos = this.favoritos.filter((f) => f.id !== favorito.id);
        this.toast.mostrar(`${favorito.nome} removida dos favoritos.`, 'info');
      } else {
        this.toast.erro('Não foi possível remover esta cidade agora.');
      }
    });
  }

  alternarDestaque(nomeCidade: string): void {
    const novoDestaque =
      this.favoritosService.destaqueAtual === nomeCidade ? null : nomeCidade;
    this.favoritosService.definirDestaque(novoDestaque);
  }
}
