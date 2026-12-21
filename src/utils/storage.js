const safe = (fn, fallback) => { try { return fn(); } catch { return fallback; } };
export const load = (k, d = null) => safe(() => { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; }, d);
export const save = (k, v) => safe(() => localStorage.setItem(k, JSON.stringify(v)));
export const remove = (k) => safe(() => localStorage.removeItem(k));
export const sessionLoad = (k, d = null) => safe(() => { const v = sessionStorage.getItem(k); return v ? JSON.parse(v) : d; }, d);
export const sessionSave = (k, v) => safe(() => sessionStorage.setItem(k, JSON.stringify(v)));
export const sessionRemove = (k) => safe(() => sessionStorage.removeItem(k));
