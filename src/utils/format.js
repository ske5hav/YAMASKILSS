export const isEmail = (v = '') => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());
export const isStrongPassword = (v = '') => /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/.test(v);
export const passwordStrength = (p = '') => [p.length >= 8, /[a-z]/.test(p) && /[A-Z]/.test(p), /\d/.test(p), /[^A-Za-z0-9]/.test(p)].filter(Boolean).length;
export const greeting = (d = new Date()) => { const h = d.getHours(); return h < 12 ? 'Good Morning' : h < 17 ? 'Good Afternoon' : 'Good Evening'; };
export const fmtDate = (t, o) => new Date(t).toLocaleDateString(undefined, o || { day: 'numeric', month: 'long', year: 'numeric' });
export const fmtTime = (t) => new Date(t).toLocaleTimeString();
export const initials = (n = '') => n.split(' ').filter(Boolean).map((w) => w[0]).slice(0, 2).join('').toUpperCase();
