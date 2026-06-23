export interface CidadeFavorita {
  id: number;
  nome: string;
  pais: string;
  criadoEm: string;
}

export interface CidadeFavoritaRequest {
  nome: string;
  pais?: string;
}
