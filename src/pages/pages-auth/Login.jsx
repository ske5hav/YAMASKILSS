import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';
import { isEmail } from '../../utils/format';
import './Login.css';

export default function Login() {
  const { login } = useAuth(); const navigate = useNavigate(); const { state } = useLocation();
  const [f, setF] = useState({ email: state?.email || '', password: '', remember: true });
  const [show, setShow] = useState(false), [err, setErr] = useState(''), [busy, setBusy] = useState(false);
  const submit = async (e) => {
    e.preventDefault(); setErr('');
    if (!isEmail(f.email)) return setErr('Enter a valid email address.');
    if (!f.password) return setErr('Enter your password.');
    setBusy(true);
    try { await login(f); navigate(state?.from || '/dashboard', { replace: true }); } catch (x) { setErr(x.message); setBusy(false); }
  };
  return (
    <form className="auth-form" onSubmit={submit} noValidate>
      <h1>Welcome back 👋</h1><p className="auth-sub">Log in to open your dashboard.</p>
      {state?.registered && <div className="msg ok">Account created. Please log in.</div>}
      {state?.from && !state?.registered && <div className="msg info">Please log in to open that page.</div>}
      <label>Email address<input type="email" autoComplete="email" placeholder="you@company.com" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} /></label>
      <label>Password<div className="pw"><input type={show ? 'text' : 'password'} autoComplete="current-password" placeholder="Your password" value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} />
        <button type="button" className="pw-btn" onClick={() => setShow(!show)}>{show ? 'Hide' : 'Show'}</button></div></label>
      <div className="auth-row"><label className="check"><input type="checkbox" checked={f.remember} onChange={(e) => setF({ ...f, remember: e.target.checked })} /> Remember me</label></div>
      {err && <div className="msg err" role="alert">{err}</div>}
      <button className="btn btn-sky btn-block" disabled={busy}>{busy ? 'Logging in…' : 'Login'}</button>
      <p className="auth-switch">New here? <Link to="/signup">Create an account</Link></p>
    </form>
  );
}
