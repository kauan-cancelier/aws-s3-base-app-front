import { api } from "./axios"

api.interceptors.request.use((config) => {
  const tenantId = localStorage.getItem("tenantId")

  if (tenantId) {
    config.headers["X-Tenant-Id"] = tenantId
  }

  return config
})