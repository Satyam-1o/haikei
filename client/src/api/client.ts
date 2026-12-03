const API_BASE = (import.meta.env.VITE_API_BASE as string | undefined)?.replace(/\/$/, "") || "";

export async function apiGet<T>(path: string): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, { headers: { Accept: "application/json" } });
  if (!res.ok) {
    let message = `Request failed (${res.status})`;
    try {
      const body = (await res.json()) as { error?: { message?: string } | string };
      if (typeof body.error === "string") message = body.error;
      else if (body.error?.message) message = body.error.message;
    } catch {}
    throw new Error(message);
  }
  return (await res.json()) as T;
}
