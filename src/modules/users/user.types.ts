export interface User {
  id: string
  nomeCompleto: string
  email: string
}

export interface UsuarioDto {
  id: string
  nomeCompleto: string
  email: string
  fotoKey?: string
}

export interface CreateUsuarioDTO {
  nomeCompleto: string
  email: string
  senha: string
  file?: File
}