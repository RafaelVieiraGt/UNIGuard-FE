export interface Person {
    name: string,
    age: number,
    cpf: string,
    imageSrc: string
}

export interface LoginData {
  cpf: string; 
  imageSrc: string; 
}

export interface AuthResponse {
  valid: boolean;
  procurado?: boolean;
  crime?: string;
  nome?: string;
  cpf?: string;
  cpf_verdadeiro?: string;
  photo?: string;
  photo_db?: string;
  identidade_diferente?: boolean,
  nome_verdadeiro?: string
}