import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
  AuthResponse,
  LoginRequest,
  RegisterRequest,
  UsuarioLogado,
} from '../models/auth.model';

const STORAGE_KEY = 'previsaoTempo.usuario';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly apiUrl = `${environment.apiUrl}/user`;

  private readonly usuarioSubject = new BehaviorSubject<UsuarioLogado | null>(
    this.recuperarDoStorage()
  );

  readonly usuario$: Observable<UsuarioLogado | null> =
    this.usuarioSubject.asObservable();

  constructor(private readonly http: HttpClient) {}

  get usuarioAtual(): UsuarioLogado | null {
    return this.usuarioSubject.value;
  }

  get estaLogado(): boolean {
    return !!this.usuarioSubject.value?.token;
  }

  get token(): string | null {
    return this.usuarioSubject.value?.token ?? null;
  }

  login(request: LoginRequest): Observable<AuthResponse> {
    return this.http
      .post<AuthResponse>(`${this.apiUrl}/login`, request)
      .pipe(tap((resp) => this.salvarSessao(resp)));
  }

  registrar(request: RegisterRequest): Observable<AuthResponse> {
    return this.http
      .post<AuthResponse>(`${this.apiUrl}/register`, request)
      .pipe(tap((resp) => this.salvarSessao(resp)));
  }

  logout(): void {
    localStorage.removeItem(STORAGE_KEY);
    this.usuarioSubject.next(null);
  }

  private salvarSessao(resp: AuthResponse): void {
    const usuario: UsuarioLogado = {
      nome: resp.nome,
      email: resp.email,
      token: resp.token,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(usuario));
    this.usuarioSubject.next(usuario);
  }

  private recuperarDoStorage(): UsuarioLogado | null {
    try {
      const bruto = localStorage.getItem(STORAGE_KEY);
      return bruto ? (JSON.parse(bruto) as UsuarioLogado) : null;
    } catch {
      return null;
    }
  }
}
