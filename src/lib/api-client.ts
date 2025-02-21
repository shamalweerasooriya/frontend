import { auth } from "@/lib/auth"

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080"

interface FetchOptions extends RequestInit {
  token?: string
}

export async function apiClient(endpoint: string, options: FetchOptions = {}) {
  const { token, headers: customHeaders, ...rest } = options

  const headers: HeadersInit = {
    "Content-Type": "application/json",
    ...customHeaders,
  }

  if (token) {
    ;(headers as Record<string, string>)["Authorization"] = `Bearer ${token}`
  }

  const response = await fetch(`${API_URL}${endpoint}`, {
    headers,
    ...rest,
  })

  if (!response.ok) {
    const error = await response.text()
    throw new Error(`API Error ${response.status}: ${error}`)
  }

  return response.json()
}

export async function serverApiClient(endpoint: string, options: RequestInit = {}) {
  const session = await auth()
  return apiClient(endpoint, {
    ...options,
    token: session?.accessToken,
  })
}
