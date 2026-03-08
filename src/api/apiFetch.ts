// src/api/apiFetch.ts

export const apiFetch = async (
  url: string,
  options: RequestInit = {}
) => {
  const token =
    localStorage.getItem("token") || sessionStorage.getItem("token");

  // ✅ FORCE headers to be a plain object
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string> || {}),
  };

  // ✅ SAFE now
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const response = await fetch(url, {
    ...options,
    headers,
  });

  return response;
};
