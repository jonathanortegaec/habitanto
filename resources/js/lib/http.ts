import { useToast } from '../composables/useToast';

async function parseJsonSafe(res: Response) {
  const txt = await res.text();
  try {
    return txt ? JSON.parse(txt) : null;
  } catch (e) {
    return txt;
  }
}

export async function get(url: string, options: RequestInit = {}) {
  const toast = useToast();
  try {
    const res = await fetch(url, { ...options, method: 'GET' });
    if (!res.ok) {
      const data = await parseJsonSafe(res);
      const msg = (data && (data.message || data.error)) || `Request failed: ${res.status}`;
      toast.error(msg);
      return { ok: false, status: res.status, data: null, error: msg };
    }
    const data = await parseJsonSafe(res);
    return { ok: true, status: res.status, data };
  } catch (e: any) {
    toast.error(e?.message || 'Network error');
    return { ok: false, status: 0, data: null, error: e?.message || 'Network error' };
  }
}

export async function post(url: string, body: any, options: RequestInit = {}) {
  const toast = useToast();
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
      body: JSON.stringify(body),
      ...options,
    });
    if (!res.ok) {
      const data = await parseJsonSafe(res);
      const msg = (data && (data.message || data.error)) || `Request failed: ${res.status}`;
      toast.error(msg);
      return { ok: false, status: res.status, data: null, error: msg };
    }
    const data = await parseJsonSafe(res);
    return { ok: true, status: res.status, data };
  } catch (e: any) {
    toast.error(e?.message || 'Network error');
    return { ok: false, status: 0, data: null, error: e?.message || 'Network error' };
  }
}

export default { get, post };
