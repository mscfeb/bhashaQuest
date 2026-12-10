const localApiUrl = import.meta.env.MODE === "development" ? "http://127.0.0.1:8000" : "";
const apiBaseUrl = (import.meta.env.VITE_API_BASE_URL?.trim() || localApiUrl)
  .replace(/\/+$/, "");

export const googleClientId = import.meta.env.VITE_GOOGLE_CLIENT_ID?.trim();

export function getApiBaseUrl() {
  if (!apiBaseUrl) {
    throw new Error("The API is not configured. Set VITE_API_BASE_URL for this environment.");
  }
  return apiBaseUrl;
}
