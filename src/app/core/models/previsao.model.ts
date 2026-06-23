export interface PrevisaoAtual {
  cidade: string;
  pais: string;
  temperatura: number;
  temperaturaMin: number;
  temperaturaMax: number;
  umidade: number;
  descricao: string;
  icone: string;
  dataHora: string;
}

export interface PrevisaoDiaria {
  temperaturaMin: number;
  temperaturaMax: number;
  umidade: number;
  descricao: string;
  icone: string;
  data: string;
}

export interface Previsao5Dias {
  cidade: string;
  pais: string;
  previsoes: PrevisaoDiaria[];
}
