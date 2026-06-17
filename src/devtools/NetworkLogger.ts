export interface NetworkEntry {
  id: string;
  method: string;
  url: string;
  status: number | null;
  duration: number | null;
  requestBody: string;
  responseBody: string;
  error: string | null;
  timestamp: number;
}

const MAX_ENTRIES = 50;
const history: NetworkEntry[] = [];
const listeners = new Set<() => void>();

function notify() {
  listeners.forEach(l => l());
}

function addEntry(entry: NetworkEntry) {
  history.unshift(entry);
  if (history.length > MAX_ENTRIES) history.length = MAX_ENTRIES;
  notify();
}

function updateEntry(id: string, patch: Partial<NetworkEntry>) {
  const idx = history.findIndex(e => e.id === id);
  if (idx !== -1) {
    history[idx] = { ...history[idx], ...patch };
    notify();
  }
}

export function getHistory(): NetworkEntry[] {
  return [...history];
}

export function clearHistory(): void {
  history.length = 0;
  notify();
}

export function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

// Intercept global.fetch — call this once at app startup (__DEV__ only)
export function installNetworkInterceptor(): void {
  if (!__DEV__) return;
  // eslint-disable-next-line no-undef
  const g = globalThis as typeof globalThis & { fetch: typeof fetch };
  const original = g.fetch;
  // @ts-ignore — patching global fetch
  g.fetch = async (input: RequestInfo, init?: RequestInit) => {
    const url =
      typeof input === 'string'
        ? input
        : (input as Request).url ?? String(input);
    const method = (
      init?.method ??
      (typeof input !== 'string' ? (input as Request).method : undefined) ??
      'GET'
    ).toUpperCase();
    let requestBody = '';
    try {
      if (init?.body) requestBody = String(init.body);
    } catch {
      /* ignore */
    }

    const timestamp = Date.now();
    const id = `${timestamp}-${Math.random().toString(36).slice(2, 7)}`;
    const entry: NetworkEntry = {
      id,
      method,
      url,
      status: null,
      duration: null,
      requestBody,
      responseBody: '',
      error: null,
      timestamp,
    };
    addEntry(entry);

    try {
      const response = await original(input as RequestInfo, init);
      // Read the clone body in the background — do NOT await before returning
      // the original response, as awaiting here can interfere with the
      // caller's own body read (React Native's clone may share the buffer).
      const clone = response.clone();
      clone
        .text()
        .then(rb =>
          updateEntry(id, {
            status: response.status,
            duration: Date.now() - timestamp,
            responseBody: rb,
          }),
        )
        .catch(() =>
          updateEntry(id, {
            status: response.status,
            duration: Date.now() - timestamp,
          }),
        );
      return response;
    } catch (err) {
      updateEntry(id, { error: String(err), duration: Date.now() - timestamp });
      throw err;
    }
  };
}
