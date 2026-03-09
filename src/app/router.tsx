import { createBrowserRouter } from "react-router-dom"

import Login from "@/pages/usuarios/Login"
import AuthChoice from "@/pages/usuarios/AuthChoice"
import UsuariosPage from "@/pages/usuarios/Usuarios"
import UsuarioCreatePage from "@/pages/usuarios/CriarUsuario"
import PerfilUsuarioPage from "@/pages/usuarios/Perfil"

export const router = createBrowserRouter([
  {
    path: "/",
    element: <AuthChoice />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/usuarios",
    element: <UsuariosPage />,
  },
  {
    path: "usuarios/register",
    element: <UsuarioCreatePage />,
  },
  {
    path: "/perfil/:id",
    element: <PerfilUsuarioPage />,
  }
])