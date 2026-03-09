import type { CreateUsuarioDTO, UsuarioDto } from "@/modules/users/user.types"
import { api } from "./axios"
import type { Page } from "@/modules/users/page"

export const UsuarioService = {

  async listar(): Promise<Page<UsuarioDto>> {
    const response = await api.get("/usuarios")
    return response.data
  },

  async buscarPorId(id: string): Promise<UsuarioDto> {
    const response = await api.get(`/usuarios/${id}`)
    return response.data
  },

  async criar(data: CreateUsuarioDTO) {
    const formData = new FormData()

    formData.append("nomeCompleto", data.nomeCompleto)
    formData.append("email", data.email)
    formData.append("senha", data.senha)

    if (data.file) {
      formData.append("file", data.file)
    }

    const response = await api.post("/usuarios", formData, {
      headers: {
        "Content-Type": "multipart/form-data"
      }
    })

    return response.data
  },

  async atualizar(id: string, data: Partial<CreateUsuarioDTO>) {
    const formData = new FormData()

    formData.append("nomeCompleto", data.nomeCompleto || "")
    formData.append("email", data.email || "")
    
    if (data.senha) {
      formData.append("senha", data.senha)
    }

    const response = await api.put(`/usuarios/${id}`, formData, {
      headers: {
        "Content-Type": "multipart/form-data"
      }
    })

    return response.data
  },

  async uploadFoto(id: string, file: File) {
    const formData = new FormData()
    formData.append("file", file)

    const response = await api.post(`/usuarios/${id}/photo`, formData, {
      headers: {
        "Content-Type": "multipart/form-data"
      }
    })

    return response.data
  }

}