import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export type TipoToast = 'sucesso' | 'erro' | 'info';

export interface ToastMensagem {
  id: number;
  texto: string;
  tipo: TipoToast;
}

@Injectable({ providedIn: 'root' })
export class ToastService {
  private contador = 0;
  private readonly toastsSubject = new BehaviorSubject<ToastMensagem[]>([]);

  readonly toasts$: Observable<ToastMensagem[]> = this.toastsSubject.asObservable();

  mostrar(texto: string, tipo: TipoToast = 'info', duracaoMs = 3000): void {
    const id = ++this.contador;
    const atual = this.toastsSubject.value;
    this.toastsSubject.next([...atual, { id, texto, tipo }]);

    setTimeout(() => this.remover(id), duracaoMs);
  }

  sucesso(texto: string): void {
    this.mostrar(texto, 'sucesso');
  }

  erro(texto: string): void {
    this.mostrar(texto, 'erro', 4000);
  }

  private remover(id: number): void {
    this.toastsSubject.next(this.toastsSubject.value.filter((t) => t.id !== id));
  }
}
