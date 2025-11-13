export async function getQuestions(round: string) {
  const res = await fetch(`/api/questions/${encodeURIComponent(round)}`);
  if (!res.ok) throw new Error("Failed to fetch questions");
  return res.json();
}

export async function submitSubmission(payload: any) {
  const res = await fetch(`/api/submissions`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || "Failed to submit");
  }
  return res.json();
}