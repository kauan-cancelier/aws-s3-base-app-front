import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useNavigate } from "react-router"

export default function AuthChoice() {
    const navigate = useNavigate()
    return (
        <div className="min-h-screen bg-white flex items-center justify-center p-6">
            <div className="w-full max-w-sm space-y-8">

                <div className="text-center space-y-2">
                    <h1 className="text-2xl font-semibold tracking-tight">
                        Bem-vindo
                    </h1>
                    <p className="text-sm text-muted-foreground">
                        Acesse sua conta ou crie uma nova
                    </p>
                </div>

                <Card className="border border-gray-200 shadow-none rounded-xl">
                    <CardContent className="p-8 space-y-4">

                        <Button className="w-full h-9 text-sm" onClick={() => navigate("/login")}>
                            Login
                        </Button>

                        <Button className="w-full h-9 text-sm" variant="outline" onClick={() => navigate("/usuarios/register")}>
                            Cadastre-se
                        </Button>

                        <Button className="w-full h-9 text-sm" variant="secondary" onClick={() => navigate("/perfil/550e8400-e29b-41d4-a716-446655440002")}>
                            Meu Perfil (Admin)
                        </Button>

                    </CardContent>
                </Card>

                <p className="text-xs text-center text-muted-foreground">
                    © 2026 Sua Empresa
                </p>

            </div>
        </div>
    )
}