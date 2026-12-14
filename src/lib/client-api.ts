export class ApiError extends Error {
  status: number;
  data: Record<string, unknown>;
  constructor(message: string, status: number, data: Record<string, unknown>) {
    super(message);
    this.status = status;
    this.data = data;
  }
}

/** Thin fetch wrapper: sends cookies, parses JSON, throws ApiError on failure. */
export async function api<T = Record<string, unknown>>(url: string, init: RequestInit = {}): Promise<T> {
  const headers = new Headers(init.headers);
  if (init.body && !(init.body instanceof FormData) && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }
  const res = await fetch(url, { ...init, headers, credentials: "same-origin" });
  let data: Record<string, unknown> = {};
  try {
    data = await res.json();
  } catch {
    /* non-JSON response */
  }
  if (!res.ok || data.ok === false) {
    throw new ApiError(
      typeof data.error === "string" ? data.error : "Request failed. Please try again.",
      res.status,
      data,
    );
  }
  return data as T;
}

export const post = <T = Record<string, unknown>>(url: string, body: unknown) =>
  api<T>(url, { method: "POST", body: JSON.stringify(body) });
