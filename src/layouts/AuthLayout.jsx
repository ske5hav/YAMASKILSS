import { Link, Navigate, Outlet } from 'react-router-dom';
import useAuth from '../hooks/useAuth';

// Shared frame for Login and Signup. Logged-in users are sent to the dashboard.
export default function AuthLayout() {
  const { isAuthenticated } = useAuth();
  if (isAuthenticated) return <Navigate to="/dashboard" replace />;
  return (
    <div className="auth-page"><div className="auth-card">
      <div className="auth-visual">
        <Link to="/" className="brand"><span className="brand-mark">Y</span><span>YaMaSkill’s</span></Link>
        <div className="sun"><span className="sun-top" /><span className="sun-glow" /></div>
        <p className="auth-quote">Know your team’s skills.<br />Close every gap.</p>
      </div>
      <div className="auth-form-wrap"><Outlet /></div>
    </div></div>
  );
}
