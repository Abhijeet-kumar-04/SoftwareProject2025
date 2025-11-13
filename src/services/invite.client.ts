const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";

export async function sendInvite(teamId: string, userEmail: string) {
  const res = await fetch(`${API_BASE}/api/invite/send`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ teamId, userEmail }),
  });
  if (!res.ok) throw await res.json();
  return res.json();
}

export async function getMyInvites() {
  const res = await fetch(`${API_BASE}/api/invite/my-invites`, {
    credentials: "include",
  });
  if (!res.ok) throw await res.json();
  return res.json();
}

export async function acceptInvite(inviteId: string) {
  const res = await fetch(`${API_BASE}/api/invite/accept`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ inviteId }),
  });
  if (!res.ok) throw await res.json();
  return res.json();
}

export async function declineInvite(inviteId: string) {
  const res = await fetch(`${API_BASE}/api/invite/decline`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ inviteId }),
  });
  if (!res.ok) throw await res.json();
  return res.json();
}