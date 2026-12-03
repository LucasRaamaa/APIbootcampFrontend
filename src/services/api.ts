const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export async function apiRequest<T = any>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const token = localStorage.getItem("token");

  const headers: HeadersInit = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    const errorMsg = data?.error || data?.message || "Ocurrió un error en la solicitud";

    // Si vence o falla el token en una ruta protegida, notificamos cierre de sesion limpio
    const isPasswordCheck = endpoint === "/auth/me/password" && errorMsg.toLowerCase().includes("contraseña");
    if (response.status === 401 && token && !isPasswordCheck) {
      window.dispatchEvent(new CustomEvent("auth:expired", { detail: errorMsg }));
    }

    const details = data?.details ? ` (${data.details.join(", ")})` : "";
    throw new Error(`${errorMsg}${details}`);
  }

  return data;
}
