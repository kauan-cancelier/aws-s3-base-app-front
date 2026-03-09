import { useState } from "react"
import { Eye, EyeOff, Upload } from "lucide-react"
import { UsuarioService } from "@/core/login.service"
import { useNavigate } from "react-router-dom"

export default function UsuarioCreatePage() {
  const navigate = useNavigate()

  const [nomeCompleto, setNomeCompleto] = useState("")
  const [email, setEmail] = useState("")
  const [senha, setSenha] = useState("")
  const [confirmacaoSenha, setConfirmacaoSenha] = useState("")
  const [file, setFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(null)

  const [showSenha, setShowSenha] = useState(false)
  const [showConfirmacao, setShowConfirmacao] = useState(false)

  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  function validarSenha(s: string) {
    return (
      s.length >= 8 &&
      /[a-z]/.test(s) &&
      /[A-Z]/.test(s)
    )
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return

    setFile(file)
    setPreview(URL.createObjectURL(file))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)

    if (!validarSenha(senha)) {
      return setError("A senha deve ter no mínimo 8 caracteres, com maiúsculas e minúsculas.")
    }

    if (senha !== confirmacaoSenha) {
      return setError("As senhas não coincidem.")
    }

    try {
      setLoading(true)

      const response = await UsuarioService.criar({
        nomeCompleto,
        email,
        senha,
        file: file ?? undefined
      })

      alert("Usuário criado com sucesso!")
      navigate(`/perfil/${response.id}`)

    } catch {
      setError("Erro ao criar usuário.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">

      <div className="bg-white w-full max-w-lg rounded-2xl shadow-sm border border-gray-200 p-8">

        <h1 className="text-2xl font-semibold text-gray-800 mb-2">
          Criar Usuário
        </h1>
        <p className="text-gray-500 text-sm mb-6">
          Preencha as informações abaixo
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">

          {/*  */}
          <div className="flex flex-col items-center gap-3">
            <div className="w-24 h-24 rounded-full bg-gray-100 overflow-hidden flex items-center justify-center">
              {preview ? (
                <img
                  src={preview}
                  alt=""
                  className="w-full h-full object-cover"
                />
              ) : (
                <Upload className="text-gray-400" size={28} />
              )}
            </div>

            <label className="cursor-pointer text-sm text-purple-600 hover:underline">
              Alterar 
              <input
                type="file"
                accept="image/*"
                onChange={handleChange}
                className="hidden"
              />
            </label>
          </div>

          {/* Nome */}
          <div>
            <label className="text-sm text-gray-600">Nome completo</label>
            <input
              type="text"
              value={nomeCompleto}
              onChange={(e) => setNomeCompleto(e.target.value)}
              required
              className="w-full mt-1 px-4 py-2.5 border rounded-xl focus:ring-2 focus:ring-purple-500 outline-none"
            />
          </div>

          {/* Email */}
          <div>
            <label className="text-sm text-gray-600">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full mt-1 px-4 py-2.5 border rounded-xl focus:ring-2 focus:ring-purple-500 outline-none"
            />
          </div>

          {/* Senha */}
          <div>
            <label className="text-sm text-gray-600">Senha</label>
            <div className="relative mt-1">
              <input
                type={showSenha ? "text" : "password"}
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                required
                className="w-full px-4 py-2.5 border rounded-xl focus:ring-2 focus:ring-purple-500 outline-none"
              />
              <button
                type="button"
                onClick={() => setShowSenha(!showSenha)}
                className="absolute right-3 top-3 text-gray-500"
              >
                {showSenha ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {/* Confirmar Senha */}
          <div>
            <label className="text-sm text-gray-600">Confirmar senha</label>
            <div className="relative mt-1">
              <input
                type={showConfirmacao ? "text" : "password"}
                value={confirmacaoSenha}
                onChange={(e) => setConfirmacaoSenha(e.target.value)}
                required
                className="w-full px-4 py-2.5 border rounded-xl focus:ring-2 focus:ring-purple-500 outline-none"
              />
              <button
                type="button"
                onClick={() => setShowConfirmacao(!showConfirmacao)}
                className="absolute right-3 top-3 text-gray-500"
              >
                {showConfirmacao ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {/* Erro */}
          {error && (
            <div className="bg-red-50 text-red-600 text-sm p-3 rounded-xl border border-red-200">
              {error}
            </div>
          )}

          {/* Botão */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-3 rounded-xl font-medium hover:opacity-90 transition disabled:opacity-50"
          >
            {loading ? "Criando..." : "Criar Usuário"}
          </button>

        </form>
      </div>
    </div>
  )
}