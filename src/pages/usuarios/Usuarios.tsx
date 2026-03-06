import { useEffect, useState } from "react"
import { Plus, MoreHorizontal } from "lucide-react"

import type { Page } from "@/modules/users/page"
import type { UsuarioDto } from "@/modules/users/user.types"
import { UsuarioService } from "@/core/login.service"


export default function UsuariosPage() {

  const [page, setPage] = useState<Page<UsuarioDto> | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [search, setSearch] = useState("")

  useEffect(() => {
    carregarUsuarios()
  }, [])

  async function carregarUsuarios() {
    try {
      setLoading(true)
      const response = await UsuarioService.listar()
      setPage(response)
    } catch (err) {
      setError("Erro ao carregar usuários")
    } finally {
      setLoading(false)
    }
  }

  const usuariosFiltrados =
    page?.content.filter((u) =>
      u.nomeCompleto.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase())
    ) ?? []

  return (
    <div className="p-8 bg-gray-50 min-h-screen">

      {/* Header */}
      <div className="flex justify-between items-start mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-gray-800">
            Usuários
          </h1>
          <p className="text-gray-500 text-sm">
            Gerencie os usuários do sistema
          </p>
        </div>

        <button className="flex items-center gap-2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-5 py-2.5 rounded-xl shadow hover:opacity-90 transition">
          <Plus size={18} />
          Novo Usuário
        </button>
      </div>

      {/* Busca */}
      <div className="mb-6">
        <input
          type="text"
          placeholder="Buscar por nome ou e-mail..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full max-w-xl px-4 py-2.5 border rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
        />
      </div>

      {/* Estados */}
      {loading && (
        <div className="bg-white p-6 rounded-2xl shadow-sm border text-gray-500">
          Carregando usuários...
        </div>
      )}

      {error && (
        <div className="bg-red-50 p-6 rounded-2xl border border-red-200 text-red-600">
          {error}
        </div>
      )}

      {!loading && !error && (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">

          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-500 text-left">
              <tr>
                <th className="px-6 py-4">Usuário</th>
                <th className="px-6 py-4">Email</th>
                <th className="px-6 py-4 text-right">Ações</th>
              </tr>
            </thead>

            <tbody>
              {usuariosFiltrados.map((user) => (
                <tr key={user.id} className="border-t">
                  <td className="px-6 py-4 flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-indigo-600 text-white flex items-center justify-center font-semibold">
                      {user.nomeCompleto
                        .split(" ")
                        .map(n => n[0])
                        .slice(0, 2)
                        .join("")}
                    </div>

                    <span className="font-medium text-gray-800">
                      {user.nomeCompleto}
                    </span>
                  </td>

                  <td className="px-6 py-4 text-gray-600">
                    {user.email}
                  </td>

                  <td className="px-6 py-4 text-right">
                    <button className="p-2 hover:bg-gray-100 rounded-lg transition">
                      <MoreHorizontal size={18} />
                    </button>
                  </td>
                </tr>
              ))}

              {usuariosFiltrados.length === 0 && (
                <tr>
                  <td
                    colSpan={3}
                    className="text-center py-10 text-gray-400"
                  >
                    Nenhum usuário encontrado
                  </td>
                </tr>
              )}
            </tbody>
          </table>

        </div>
      )}
    </div>
  )
}