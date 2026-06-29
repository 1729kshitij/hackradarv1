const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

export function getGoogleAuthUrl() {
  return `${API_URL.replace(/\/$/, "")}/auth/google`;
}

export async function logout() {
  await fetch(`${API_URL.replace(/\/$/, "")}/auth/logout`, {
    method: "POST",
    credentials: "include",
  });
}
