import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export default function Login() {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-6">
      <div className="w-full max-w-sm space-y-8">

        {/* Header */}
        <div className="space-y-2 text-center">
          <h1 className="text-2xl font-semibold tracking-tight">
            Acessar conta
          </h1>
          <p className="text-sm text-muted-foreground">
            Entre com suas credenciais para continuar
          </p>
        </div>

        {/* Card */}
        <Card className="border border-gray-200 shadow-none rounded-xl">
          <CardContent className="p-8 space-y-6">

            {/* Email */}
            <div className="space-y-2">
              <label className="text-xs text-muted-foreground">
                E-mail
              </label>
              <Input
                type="email"
                placeholder="admin@empresa.com"
                className="h-9"
              />
            </div>

            {/* Senha */}
            <div className="space-y-2">
              <label className="text-xs text-muted-foreground">
                Senha
              </label>
              <Input
                type="password"
                placeholder="••••••••"
                className="h-9"
              />
            </div>

            {/* Esqueci senha */}
            <div className="flex justify-end">
              <button className="text-xs text-muted-foreground hover:text-black transition">
                Esqueci minha senha
              </button>
            </div>

            {/* Botão */}
            <Button className="w-full h-9 text-sm">
              Entrar
            </Button>

          </CardContent>
        </Card>

        {/* Footer */}
        <p className="text-xs text-center text-muted-foreground">
          © 2026 Sua Empresa
        </p>

      </div>
    </div>
  )
}