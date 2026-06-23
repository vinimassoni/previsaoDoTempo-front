import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-icone-clima',
  templateUrl: './icone-clima.component.html',
  styleUrl: './icone-clima.component.scss',
})
export class IconeClimaComponent {
  @Input({ required: true }) codigo!: string;
  @Input() descricao = 'Condição do tempo';
  @Input() tamanho: 'pequeno' | 'medio' | 'grande' = 'medio';

  imagemFalhou = false;

  get urlIcone(): string {
    return `https://openweathermap.org/img/wn/${this.codigo}@2x.png`;
  }

  get emojiFallback(): string {
    const prefixo = this.codigo?.slice(0, 2);
    const mapa: Record<string, string> = {
      '01': '☀️',
      '02': '🌤️',
      '03': '☁️',
      '04': '☁️',
      '09': '🌧️',
      '10': '🌦️',
      '11': '⛈️',
      '13': '❄️',
      '50': '🌫️',
    };
    return mapa[prefixo] ?? '🌡️';
  }

  onErro(): void {
    this.imagemFalhou = true;
  }
}
