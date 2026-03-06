import { api } from "./axios"

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token")
  const tenantId = localStorage.getItem("tenantId")

  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }

  if (tenantId) {
    config.headers["X-Tenant-Id"] = tenantId
  }

  return config
})