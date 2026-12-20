export class GoogleApiError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
  }
}

export type TokenProvider = () => Promise<string>;

/** Minimal authorized JSON client for Google REST APIs. */
export function googleClient(getToken: TokenProvider, fetchImpl: typeof fetch = fetch) {
  return async function request<T>(url: string, init: { method?: string; body?: unknown } = {}): Promise<T> {
    const token = await getToken();
    const res = await fetchImpl(url, {
      method: init.method ?? 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
        ...(init.body !== undefined ? { 'Content-Type': 'application/json' } : {}),
      },
      body: init.body !== undefined ? JSON.stringify(init.body) : undefined,
    });
    if (!res.ok) {
      let message = `${res.status} ${res.statusText}`;
      try {
        const err = await res.json();
        message = err?.error?.message ?? message;
      } catch {}
      throw new GoogleApiError(res.status, message);
    }
    if (res.status === 204) return undefined as T;
    const text = await res.text();
    return (text ? JSON.parse(text) : undefined) as T;
  };
}

export type GoogleRequest = ReturnType<typeof googleClient>;
