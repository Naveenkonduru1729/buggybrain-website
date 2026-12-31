// Small Supabase client over fetch. The key below is the publishable key: it is meant for browsers,
// and Row Level Security decides what it can reach. Never put a service-role key in this project.
export const SUPABASE_URL = 'https://vceyadiklpzxuwdpvjhq.supabase.co';
const KEY = 'sb_publishable_gNgaW1BZLV1CcAua0BxE_w_xf2hc-B-';
const STORE = 'bb.session';
export type User = { id: string; email?: string; phone?: string };
type Session = { access_token: string; refresh_token: string; expires_at: number; user: User };

let session: Session | null = null;
let loaded = false;
const listeners = new Set<() => void>();
const tell = () => listeners.forEach((f) => f());
export const onAuth = (f: () => void) => { listeners.add(f); return () => { listeners.delete(f); }; };
export const currentUser = (): User | null => session?.user ?? null;

function keep(s: Session | null) {
  session = s;
  try { if (s) localStorage.setItem(STORE, JSON.stringify(s)); else localStorage.removeItem(STORE); } catch { /* private mode */ }
  tell();
}
async function call<T>(path: string, init: RequestInit & { token?: string } = {}): Promise<T> {
  const headers: Record<string, string> = { apikey: KEY, 'Content-Type': 'application/json', ...(init.headers as Record<string, string>) };
  if (init.token) headers.Authorization = `Bearer ${init.token}`;
  let res: Response;
  try { res = await fetch(SUPABASE_URL + path, { ...init, headers, signal: AbortSignal.timeout(20000) }); }
  catch { throw new Error('Could not reach the server. Check your connection and try again.'); }
  const text = await res.text();
  let body: unknown = null;
  try { body = text ? JSON.parse(text) : null; } catch { /* not JSON */ }
  if (!res.ok) {
    const b = (body ?? {}) as { msg?: string; message?: string; error_description?: string };
    throw Object.assign(new Error(b.msg || b.message || b.error_description || `The server returned an error (${res.status}).`), { status: res.status });
  }
  return body as T;
}
type TokenReply = { access_token?: string; refresh_token?: string; expires_in?: number; user?: User };
const accept = (r: TokenReply) => {
  if (!r.access_token || !r.refresh_token || !r.user) return false;
  keep({ access_token: r.access_token, refresh_token: r.refresh_token, expires_at: Date.now() + (r.expires_in ?? 3600) * 1000, user: { id: r.user.id, email: r.user.email, phone: r.user.phone } });
  return true;
};
let refreshing: Promise<void> | null = null;
async function token(): Promise<string | undefined> {
  if (!session) return undefined;
  if (session.expires_at - Date.now() < 60000) {
    refreshing ??= call<TokenReply>('/auth/v1/token?grant_type=refresh_token', { method: 'POST', body: JSON.stringify({ refresh_token: session.refresh_token }) })
      .then((r) => { accept(r); }).catch((e: Error) => { if (!e.message.startsWith('Could not reach')) keep(null); else throw e; }).finally(() => { refreshing = null; });
    await refreshing;
  }
  return session?.access_token;
}
/** Reads a saved session, or one returned in the address after Google sign-in or a recovery link. Returns 'recovery' for a reset link, 'expired' for one that no longer works. */
export async function loadSession(): Promise<string | null> {
  if (loaded) return null;
  loaded = true;
  try { const raw = localStorage.getItem(STORE); if (raw) session = JSON.parse(raw); } catch { /* ignore */ }
  const hash = new URLSearchParams(location.hash.slice(1));
  if (hash.get('error') || hash.get('error_code')) { history.replaceState(null, '', location.pathname); tell(); return 'expired'; }
  if (hash.get('access_token') && hash.get('refresh_token')) {
    const access = hash.get('access_token')!;
    history.replaceState(null, '', location.pathname);
    try {
      const user = await call<User>('/auth/v1/user', { token: access });
      // A link must not quietly swap one signed-in account for another.
      if (session && session.user.id !== user.id && !window.confirm(`This link is for ${user.email ?? 'another account'}. Sign out of ${session.user.email ?? 'your account'} and continue?`)) { tell(); return null; }
      accept({ access_token: access, refresh_token: hash.get('refresh_token')!, expires_in: Number(hash.get('expires_in') ?? 3600), user });
    } catch { tell(); return 'expired'; }
    return hash.get('type');
  }
  if (session) tell();
  return null;
}
const back = () => `${location.origin}/account/`;
export const auth = {
  methods: () => call<{ external: Record<string, boolean>; disable_signup: boolean }>('/auth/v1/settings'),
  signIn: async (email: string, password: string) => { accept(await call<TokenReply>('/auth/v1/token?grant_type=password', { method: 'POST', body: JSON.stringify({ email, password }) })); },
  /** True when signed in at once; false when the student must confirm by email first. */
  signUp: async (email: string, password: string) => accept(await call<TokenReply>(`/auth/v1/signup?redirect_to=${encodeURIComponent(back())}`, { method: 'POST', body: JSON.stringify({ email, password }) })),
  recover: (email: string) => call(`/auth/v1/recover?redirect_to=${encodeURIComponent(back())}`, { method: 'POST', body: JSON.stringify({ email }) }),
  setPassword: async (password: string) => call('/auth/v1/user', { method: 'PUT', token: await token(), body: JSON.stringify({ password }) }),
  sendOtp: (phone: string) => call('/auth/v1/otp', { method: 'POST', body: JSON.stringify({ phone }) }),
  verifyOtp: async (phone: string, code: string) => { accept(await call<TokenReply>('/auth/v1/verify', { method: 'POST', body: JSON.stringify({ phone, token: code, type: 'sms' }) })); },
  google: () => { location.href = `${SUPABASE_URL}/auth/v1/authorize?provider=google&redirect_to=${encodeURIComponent(back())}`; },
  signOut: async () => { const t = await token().catch(() => undefined); keep(null); if (t) await call('/auth/v1/logout?scope=local', { method: 'POST', token: t }).catch(() => {}); },
};
export const db = {
  get: async <T>(query: string) => call<T>(`/rest/v1/${query}`, { token: await token() }),
  rpc: async <T>(fn: string, args: object = {}) => call<T>(`/rest/v1/rpc/${fn}`, { method: 'POST', token: await token(), body: JSON.stringify(args) }),
  upsert: async (table: string, rows: object | object[]) => call(`/rest/v1/${table}`, { method: 'POST', token: await token(), headers: { Prefer: 'resolution=merge-duplicates,return=minimal' }, body: JSON.stringify(rows) }),
  insert: async (table: string, row: object) => call(`/rest/v1/${table}`, { method: 'POST', token: await token(), headers: { Prefer: 'return=minimal' }, body: JSON.stringify(row) }),
  patch: async (query: string, row: object) => call(`/rest/v1/${query}`, { method: 'PATCH', token: await token(), headers: { Prefer: 'return=minimal' }, body: JSON.stringify(row) }),
  remove: async (query: string) => call(`/rest/v1/${query}`, { method: 'DELETE', token: await token() }),
};
