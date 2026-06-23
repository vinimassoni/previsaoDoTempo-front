import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-card-previsao',
  templateUrl: './card-previsao.component.html',
  styleUrl: './card-previsao.component.scss',
})
export class CardPrevisaoComponent {
  @Input({ required: true }) data!: string;
  @Input({ required: true }) icone!: string;
  @Input({ required: true }) descricao!: string;
  @Input({ required: true }) temperaturaMax!: number;
  @Input({ required: true }) temperaturaMin!: number;
  @Input() destacarHoje = false;

  get diaDaSemana(): string {
    const dataObj = new Date(this.data);
    const hoje = new Date();

    const ehHoje =
      dataObj.getUTCFullYear() === hoje.getFullYear() &&
      dataObj.getUTCMonth() === hoje.getMonth() &&
      dataObj.getUTCDate() === hoje.getDate();

    if (ehHoje) return 'Hoje';

    const nome = dataObj.toLocaleDateString('pt-BR', {
      weekday: 'short',
      timeZone: 'UTC',
    });
    return nome.charAt(0).toUpperCase() + nome.slice(1).replace('.', '');
  }

  get diaEMes(): string {
    const dataObj = new Date(this.data);
    return dataObj.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      timeZone: 'UTC',
    });
  }
}
