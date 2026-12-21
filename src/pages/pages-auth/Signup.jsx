import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';
import { isEmail, isStrongPassword, passwordStrength } from "../../utils/format";
import './Login.css';
import './Signup.css';

export default function Signup() {
  const { signup } = useAuth(); const navigate = useNavigate();
  const [f, setF] = useState({ name: '', email: '', password: '', confirm: '', terms: false });
  const [show, setShow] = useState(false), [err, setErr] = useState(''), [busy, setBusy] = useState(false);
  const s = passwordStrength(f.password);
  const submit = async (e) => {
    e.preventDefault(); setErr('');
    if (f.name.trim().length < 2) return setErr('Please enter your full name.');
    if (!isEmail(f.email)) return setErr('Enter a valid email address.');
    if (!isStrongPassword(f.password)) return setErr('Password needs 8+ characters with upper-case, lower-case and a number.');
    if (f.password !== f.confirm) return setErr('Passwords do not match.');
    if (!f.terms) return setErr('Please accept the terms and conditions.');
    setBusy(true);
    try { await signup(f); navigate('/login', { replace: true, state: { registered: true, email: f.email.trim().toLowerCase() } }); } catch (x) { setErr(x.message); setBusy(false); }
  };
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  return (
    <form className="auth-form" onSubmit={submit} noValidate>
      <h1>Create your account</h1><p className="auth-sub">Start mapping your team’s skills.</p>
      <label>Full name<input autoComplete="name" placeholder="Your full name" value={f.name} onChange={set('name')} /></label>
      <label>Email address<input type="email" autoComplete="email" placeholder="you@company.com" value={f.email} onChange={set('email')} /></label>
      <label>Password<div className="pw"><input type={show ? 'text' : 'password'} autoComplete="new-password" placeholder="Create a strong password" value={f.password} onChange={set('password')} />
        <button type="button" className="pw-btn" onClick={() => setShow(!show)}>{show ? 'Hide' : 'Show'}</button></div>
        <div className="meter" aria-hidden="true">{[1, 2, 3, 4].map((i) => <i key={i} className={s >= i ? `on s${s}` : ''} />)}</div></label>
      <label>Confirm password<input type={show ? 'text' : 'password'} autoComplete="new-password" placeholder="Repeat your password" value={f.confirm} onChange={set('confirm')} /></label>
      <label className="check"><input type="checkbox" checked={f.terms} onChange={(e) => setF({ ...f, terms: e.target.checked })} /> I agree to the Terms and Conditions</label>
      {err && <div className="msg err" role="alert">{err}</div>}
      <button className="btn btn-sky btn-block" disabled={busy}>{busy ? 'Creating account…' : 'Create Account'}</button>
      <p className="auth-switch">Already have an account? <Link to="/login">Login</Link></p>
    </form>
  );
}
