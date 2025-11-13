const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";

export async function getStats() {
  const res = await fetch(`${API_BASE}/api/admin/stats`, { credentials: "include" });
  if (!res.ok) throw await res.json();
  return res.json();
}

export async function getAllUsers(page = 1) {
  const res = await fetch(`${API_BASE}/api/admin/users?page=${page}`, { credentials: "include" });
  if (!res.ok) throw await res.json();
  return res.json();
}

export async function getAllTeams(page = 1) {
  const res = await fetch(`${API_BASE}/api/admin/teams?page=${page}`, { credentials: "include" });
  if (!res.ok) throw await res.json();
  return res.json();
}

export async function getPendingInvites() {
  const res = await fetch(`${API_BASE}/api/admin/invites`, { credentials: "include" });
  if (!res.ok) throw await res.json();
  return res.json();
}

export async function deleteUser(userId: string) {
  const res = await fetch(`${API_BASE}/api/admin/user/delete`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ userId }),
  });
  if (!res.ok) throw await res.json();
  return res.json();
}

export async function deleteTeam(teamId: string) {
  const res = await fetch(`${API_BASE}/api/admin/team/delete`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ teamId }),
  });
  if (!res.ok) throw await res.json();
  return res.json();
}

export async function updateUserRole(userId: string, role: "admin" | "superadmin") {
  const res = await fetch(`${API_BASE}/api/admin/user/role`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ userId, role }),
  });
  if (!res.ok) throw await res.json();
  return res.json();
}