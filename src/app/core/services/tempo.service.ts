import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { PrevisaoAtual, Previsao5Dias } from '../models/previsao.model';

@Injectable({ providedIn: 'root' })
export class TempoService {
  private readonly apiUrl = `${environment.apiUrl}/tempo`;

  constructor(private readonly http: HttpClient) {}

  buscarPrevisaoAtual(cidade: string): Observable<PrevisaoAtual> {
    return this.http.get<PrevisaoAtual>(
      `${this.apiUrl}/${encodeURIComponent(cidade)}`
    );
  }

  buscarPrevisao5Dias(cidade: string): Observable<Previsao5Dias> {
    return this.http.get<Previsao5Dias>(
      `${this.apiUrl}/${encodeURIComponent(cidade)}/previsao`
    );
  }
}
