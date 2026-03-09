import { useState, useEffect } from "react"
import { Eye, EyeOff, Upload, User, Mail, Camera, AlertCircle } from "lucide-react"
import { UsuarioService } from "@/core/login.service"
import type { UsuarioDto } from "@/modules/users/user.types"
import { useParams } from "react-router-dom"

// URL do S3 como constante para fácil manutenção
const S3_BASE_URL = import.meta.env.VITE_S3_URL || "https://base-app-s3.s3.us-east-2.amazonaws.com"

export default function PerfilUsuarioPage() {
  const { id } = useParams()
  const [usuario, setUsuario] = useState<UsuarioDto | null>(null)
  const [nomeCompleto, setNomeCompleto] = useState("")
  const [email, setEmail] = useState("")
  const [senha, setSenha] = useState("")
  const [novaSenha, setNovaSenha] = useState("")
  const [confirmacaoNovaSenha, setConfirmacaoNovaSenha] = useState("")
  const [file, setFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(null)

  const [showSenha, setShowSenha] = useState(false)
  const [showNovaSenha, setShowNovaSenha] = useState(false)
  const [showConfirmacao, setShowConfirmacao] = useState(false)

  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [loadingUsuario, setLoadingUsuario] = useState(true)
  const [loadingImagem, setLoadingImagem] = useState(false)

  const usuarioId = id || "550e8400-e29b-41d4-a716-446655440002" // ID do admin como fallback

  useEffect(() => {
    carregarUsuario()
  }, [])

  async function carregarUsuario() {
    try {
      setLoadingUsuario(true)
      setError(null)
      
      // Timeout de 10 segundos para carregar usuário
      const timeoutPromise = new Promise((_, reject) => {
        setTimeout(() => reject(new Error('Timeout ao carregar usuário')), 10000)
      })
      
      const usuarioPromise = UsuarioService.buscarPorId(usuarioId)
      
      const usuarioEncontrado = await Promise.race([usuarioPromise, timeoutPromise]) as UsuarioDto
      
      setUsuario(usuarioEncontrado)
      setNomeCompleto(usuarioEncontrado.nomeCompleto)
      setEmail(usuarioEncontrado.email)
      
    } catch (err) {
      console.error('Erro ao carregar usuário:', err)
      setError(err instanceof Error ? err.message : "Erro ao carregar dados do usuário.")
    } finally {
      setLoadingUsuario(false)
    }
  }

  function validarSenha(s: string) {
    return (
      s.length >= 8 &&
      /[a-z]/.test(s) &&
      /[A-Z]/.test(s)
    )
  }

  function handleChangeFoto(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return

    // Carrega preview de forma assíncrona
    const reader = new FileReader()
    reader.onload = (event) => {
      setPreview(event.target?.result as string)
    }
    reader.readAsDataURL(file)
    setFile(file)
  }

  async function handleAtualizarDados(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    setSuccess(null)

    try {
      setLoading(true)

      await UsuarioService.atualizar(usuarioId, {
        nomeCompleto,
        email,
        senha: novaSenha || undefined
      })

      setSuccess("Dados atualizados com sucesso!")
      setNovaSenha("")
      setConfirmacaoNovaSenha("")
      
      // Recarrega os dados
      await carregarUsuario()

    } catch {
      setError("Erro ao atualizar dados.")
    } finally {
      setLoading(false)
    }
  }

  async function handleAtualizarFoto() {
    if (!file) return

    setError(null)
    setSuccess(null)

    try {
      setLoading(true)

      await UsuarioService.uploadFoto(usuarioId, file)
      
      setSuccess("Foto atualizada com sucesso!")
      setFile(null)
      setPreview(null)
      
      // Recarrega os dados
      await carregarUsuario()

    } catch {
      setError("Erro ao atualizar foto.")
    } finally {
      setLoading(false)
    }
  }

  // Componente para imagem assíncrona
  function ImagemPerfil({ src, alt, className }: { src?: string; alt: string; className?: string }) {
    const [imgSrc, setImgSrc] = useState<string | null>(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(false)

    useEffect(() => {
      if (!src) {
        setLoading(false)
        setError(false)
        return
      }

      setLoading(true)
      setError(false)
      
      const img = new Image()
      const timeout = setTimeout(() => {
        setLoading(false)
        setError(true)
      }, 5000) // 5 segundos de timeout

      img.onload = () => {
        clearTimeout(timeout)
        setImgSrc(src)
        setLoading(false)
        setError(false)
      }
      
      img.onerror = () => {
        clearTimeout(timeout)
        setLoading(false)
        setError(true)
      }
      
      img.src = src

      return () => {
        clearTimeout(timeout)
      }
    }, [src])

    if (loading) {
      return (
        <div className={`animate-pulse bg-gray-200 ${className}`}>
          <div className="w-full h-full flex items-center justify-center">
            <User className="text-gray-400" size={32} />
          </div>
        </div>
      )
    }

    if (error || !imgSrc) {
      return (
        <div className={`bg-gray-100 ${className}`}>
          <div className="w-full h-full flex flex-col items-center justify-center">
            <AlertCircle className="text-gray-400 mb-1" size={24} />
            <span className="text-xs text-gray-500">Erro ao carregar</span>
          </div>
        </div>
      )
    }

    return (
      <img
        src={imgSrc}
        alt={alt}
        className={className}
      />
    )
  }

  if (loadingUsuario) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-6">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8">
            <div className="animate-pulse space-y-6">
              {/* Skeleton header */}
              <div className="h-8 bg-gray-200 rounded-lg w-48"></div>
              
              {/* Skeleton foto e info */}
              <div className="flex flex-col items-center space-y-4">
                <div className="w-32 h-32 bg-gray-200 rounded-full"></div>
                <div className="h-4 bg-gray-200 rounded-lg w-64"></div>
              </div>
              
              {/* Skeleton campos */}
              <div className="space-y-4">
                <div className="h-4 bg-gray-200 rounded-lg"></div>
                <div className="h-4 bg-gray-200 rounded-lg"></div>
                <div className="h-4 bg-gray-200 rounded-lg w-3/4"></div>
              </div>
              
              {/* Skeleton botão */}
              <div className="h-12 bg-gray-200 rounded-xl"></div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (error && !usuario) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="text-red-600 text-lg">{error}</div>
          <button
            onClick={carregarUsuario}
            className="bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 transition"
          >
            Tentar novamente
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-6">
        
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 mb-6">
          <h1 className="text-2xl font-semibold text-gray-800 mb-6">
            Meu Perfil
          </h1>

          {/* Foto de Perfil */}
          <div className="flex flex-col items-center mb-8">
            <div className="relative">
              <div className="w-32 h-32 rounded-full bg-gray-100 overflow-hidden flex items-center justify-center">
                {preview ? (
                  <ImagemPerfil
                    src={preview}
                    alt="Preview da foto de perfil"
                    className="w-full h-full object-cover"
                  />
                ) : usuario.fotoKey ? (
                  <ImagemPerfil
                    src={`${S3_BASE_URL}/${usuario.fotoKey}`}
                    alt="Foto de perfil"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <User className="text-gray-400" size={48} />
                  </div>
                )}
              </div>
              <label className="absolute bottom-0 right-0 bg-purple-600 text-white p-2 rounded-full cursor-pointer hover:bg-purple-700 transition">
                <Camera size={16} />
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleChangeFoto}
                  className="hidden"
                />
              </label>
            </div>

            {file && (
              <button
                onClick={handleAtualizarFoto}
                disabled={loading}
                className="mt-4 bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition disabled:opacity-50"
              >
                {loading ? "Salvando..." : "Salvar Foto"}
              </button>
            )}
          </div>

          {/* Formulário de Dados */}
          <form onSubmit={handleAtualizarDados} className="space-y-6">
            
            {/* Nome */}
            <div>
              <label className="text-sm text-gray-600 flex items-center gap-2">
                <User size={16} />
                Nome completo
              </label>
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
              <label className="text-sm text-gray-600 flex items-center gap-2">
                <Mail size={16} />
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full mt-1 px-4 py-2.5 border rounded-xl focus:ring-2 focus:ring-purple-500 outline-none"
              />
            </div>

            {/* Nova Senha */}
            <div>
              <label className="text-sm text-gray-600">Nova senha (deixe em branco para manter atual)</label>
              <div className="relative mt-1">
                <input
                  type={showNovaSenha ? "text" : "password"}
                  value={novaSenha}
                  onChange={(e) => setNovaSenha(e.target.value)}
                  className="w-full px-4 py-2.5 border rounded-xl focus:ring-2 focus:ring-purple-500 outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowNovaSenha(!showNovaSenha)}
                  className="absolute right-3 top-3 text-gray-500"
                >
                  {showNovaSenha ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* Confirmar Nova Senha */}
            {novaSenha && (
              <div>
                <label className="text-sm text-gray-600">Confirmar nova senha</label>
                <div className="relative mt-1">
                  <input
                    type={showConfirmacao ? "text" : "password"}
                    value={confirmacaoNovaSenha}
                    onChange={(e) => setConfirmacaoNovaSenha(e.target.value)}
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
            )}

            {/* Validação de Senha */}
            {novaSenha && !validarSenha(novaSenha) && (
              <div className="bg-yellow-50 text-yellow-600 text-sm p-3 rounded-xl border border-yellow-200">
                A senha deve ter no mínimo 8 caracteres, com maiúsculas e minúsculas.
              </div>
            )}

            {novaSenha && confirmacaoNovaSenha && novaSenha !== confirmacaoNovaSenha && (
              <div className="bg-red-50 text-red-600 text-sm p-3 rounded-xl border border-red-200">
                As senhas não coincidem.
              </div>
            )}

            {/* Mensagens */}
            {error && (
              <div className="bg-red-50 text-red-600 text-sm p-3 rounded-xl border border-red-200">
                {error}
              </div>
            )}

            {success && (
              <div className="bg-green-50 text-green-600 text-sm p-3 rounded-xl border border-green-200">
                {success}
              </div>
            )}

            {/* Botão */}
            <button
              type="submit"
              disabled={loading || (novaSenha && (!validarSenha(novaSenha) || novaSenha !== confirmacaoNovaSenha))}
              className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-3 rounded-xl font-medium hover:opacity-90 transition disabled:opacity-50"
            >
              {loading ? "Salvando..." : "Salvar Alterações"}
            </button>

          </form>
        </div>
      </div>
    </div>
  )
}
