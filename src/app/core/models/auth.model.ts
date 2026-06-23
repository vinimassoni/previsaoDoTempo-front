export interface LoginRequest {
  Email: string;
  Senha: string;
}

export interface RegisterRequest {
  nome: string;
  email: string;
  senha: string;
}

export interface AuthResponse {
  token: string;
  nome: string;
  email: string;
}

export interface UsuarioLogado {
  nome: string;
  email: string;
  token: string;
}
