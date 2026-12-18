const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

interface ApiRequestOptions extends RequestInit {
  skipAuthExpiredEvent?: boolean;
}

export async function apiRequest<T = any>(
  endpoint: string,
  options: ApiRequestOptions = {}
): Promise<T> {
  const { skipAuthExpiredEvent = false, ...fetchOptions } = options;

  const headers: HeadersInit = {
    "Content-Type": "application/json",
    ...fetchOptions.headers,
  };

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...fetchOptions,
    credentials: "include",
    headers,
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    const errorMsg = data?.error || data?.message || "Ocurrió un error en la solicitud";

    const isLoginOrPasswordCheck =
      endpoint === "/auth" ||
      (endpoint === "/auth/me/password" && errorMsg.toLowerCase().includes("contraseña"));

    if (response.status === 401 && !skipAuthExpiredEvent && !isLoginOrPasswordCheck) {
      window.dispatchEvent(new CustomEvent("auth:expired", { detail: errorMsg }));
    }

    const details = data?.details ? ` (${data.details.join(", ")})` : "";
    throw new Error(`${errorMsg}${details}`);
  }

  return data;
}
