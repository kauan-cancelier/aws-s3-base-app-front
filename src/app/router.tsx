import { createBrowserRouter } from "react-router-dom"

import Login from "@/pages/usuarios/Login"
import AuthChoice from "@/pages/usuarios/AuthChoice"
import UsuariosPage from "@/pages/usuarios/Usuarios"
import UsuarioCreatePage from "@/pages/usuarios/CriarUsuario"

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
  }
])