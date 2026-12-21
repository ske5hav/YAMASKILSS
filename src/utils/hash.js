// Demo-only password hashing (SHA-256 in the browser). Real apps must hash on a server.
export async function sha256(text) {
  try {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('yamaskills:' + text));
    return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
  } catch { return btoa(unescape(encodeURIComponent(text))); }
}
