import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, catchError, map, of, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { CidadeFavorita, CidadeFavoritaRequest } from '../models/favorito.model';

const STORAGE_KEY = 'previsaoTempo.favoritos';
const STORAGE_DESTAQUE_KEY = 'previsaoTempo.cidadeDestaque';

@Injectable({ providedIn: 'root' })
export class FavoritosService {
  private readonly apiUrl = `${environment.apiUrl}/favoritos`;

  private readonly favoritosSubject = new BehaviorSubject<CidadeFavorita[]>(
    this.recuperarDoStorage()
  );

  private readonly destaqueSubject = new BehaviorSubject<string | null>(
    localStorage.getItem(STORAGE_DESTAQUE_KEY)
  );

  readonly favoritos$: Observable<CidadeFavorita[]> =
    this.favoritosSubject.asObservable();


  readonly destaque$: Observable<string | null> =
    this.destaqueSubject.asObservable();

  constructor(private readonly http: HttpClient) {}

  get favoritosAtuais(): CidadeFavorita[] {
    return this.favoritosSubject.value;
  }

  get destaqueAtual(): string | null {
    return this.destaqueSubject.value;
  }


  carregar(): Observable<CidadeFavorita[]> {
    return this.http.get<CidadeFavorita[]>(this.apiUrl).pipe(
      tap((lista) => this.atualizarEstado(lista)),
      catchError(() => {
        return of(this.favoritosAtuais);
      })
    );
  }

  adicionar(nome: string, pais = 'BR'): Observable<CidadeFavorita | null> {
    const request: CidadeFavoritaRequest = { nome, pais };
    return this.http.post<CidadeFavorita>(this.apiUrl, request).pipe(
      tap((nova) => {
        const atualizada = [...this.favoritosAtuais, nova];
        this.atualizarEstado(atualizada);
      }),
      catchError(() => of(null))
    );
  }

  remover(id: number): Observable<boolean> {
    const removida = this.favoritosAtuais.find((c) => c.id === id);

    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
      tap(() => {
        const atualizada = this.favoritosAtuais.filter((c) => c.id !== id);
        this.atualizarEstado(atualizada);

        if (removida && this.destaqueSubject.value === removida.nome) {
          this.definirDestaque(null);
        }
      }),
      map(() => true),
      catchError(() => of(false))
    );
  }

  ehFavorita(nomeCidade: string): boolean {
    return this.favoritosAtuais.some(
      (c) => c.nome.toLowerCase() === nomeCidade.toLowerCase()
    );
  }

  definirDestaque(nomeCidade: string | null): void {
    if (nomeCidade) {
      localStorage.setItem(STORAGE_DESTAQUE_KEY, nomeCidade);
    } else {
      localStorage.removeItem(STORAGE_DESTAQUE_KEY);
    }
    this.destaqueSubject.next(nomeCidade);
  }

  limparEstado(): void {
    this.favoritosSubject.next([]);
    localStorage.removeItem(STORAGE_KEY);
  }

  private atualizarEstado(lista: CidadeFavorita[]): void {
    this.favoritosSubject.next(lista);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(lista));
  }

  private recuperarDoStorage(): CidadeFavorita[] {
    try {
      const bruto = localStorage.getItem(STORAGE_KEY);
      return bruto ? (JSON.parse(bruto) as CidadeFavorita[]) : [];
    } catch {
      return [];
    }
  }
}
