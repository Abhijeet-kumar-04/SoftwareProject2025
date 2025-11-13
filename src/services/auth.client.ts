const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";

export async function signup(payload: { name: string; email: string; password: string; teamName?: string }) {
  const res = await fetch(`${API_BASE}/api/signup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include", // keep this
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const err = await res.json();
    throw err;
  }
  return res.json();
}

export async function login({ email, password }: { email: string; password: string }) {
  const res = await fetch(`${API_BASE}/api/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ email, password }),
  });

  const ct = res.headers.get("content-type") || "";
  if (!ct.includes("application/json")) {
    const text = await res.text().catch(() => "<no body>");
    throw new Error(`Login returned non-JSON (status ${res.status}). Preview: ${text.slice(0,200)}`);
  }

  const body = await res.json();
  if (!res.ok) throw new Error(body?.error || body?.message || JSON.stringify(body));
  return body;
}

export async function me() {
  const res = await fetch(`${API_BASE}/api/me`, { 
    credentials: "include", // keep this
    headers: { "Content-Type": "application/json" },
  });
  if (!res.ok) {
    const err = await res.json();
    throw err;
  }
  return res.json();
}

export async function logout() {
  const res = await fetch(`${API_BASE}/api/logout`, { 
    method: "POST",
    credentials: "include", // keep this
  });
  if (!res.ok) {
    const err = await res.json();
    throw err;
  }
  return res.json();
}