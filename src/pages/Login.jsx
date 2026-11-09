import { useState } from 'react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import { FaGoogle } from 'react-icons/fa6';
import toast from 'react-hot-toast';
import AuthShell from '../components/AuthShell';
import PasswordInput from '../components/PasswordInput';
import { useAuth } from '../context/AuthContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { authErrorMessage } from '../lib/authErrors';

export default function Login() {
  useDocumentTitle('Login');
  const { user, login, loginWithGoogle } = useAuth();
  const location = useLocation();
  const from = location.state?.from;
  const destination = from ? `${from.pathname}${from.search || ''}` : '/';

  const [form, setForm] = useState({ email: '', password: '' });
  const [busy, setBusy] = useState(false);

  // Once signed in (or when visiting while signed in) go to the page the person wanted.
  if (user) return <Navigate to={destination} replace />;

  const update = (name) => (event) => setForm((current) => ({ ...current, [name]: event.target.value }));

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!form.email.trim() || !form.password) {
      toast.error('Please enter your email and password.');
      return;
    }
    setBusy(true);
    try {
      await login(form.email.trim(), form.password);
      toast.success('Welcome back! You are now logged in.');
    } catch (error) {
      toast.error(authErrorMessage(error));
    } finally {
      setBusy(false);
    }
  };

  const handleGoogle = async () => {
    setBusy(true);
    try {
      await loginWithGoogle();
      toast.success('Signed in with Google. Welcome to Artify!');
    } catch (error) {
      toast.error(authErrorMessage(error));
    } finally {
      setBusy(false);
    }
  };

  return (
    <AuthShell
      quote="Every artist was first an amateur who kept showing up."
      note="Log in to like artworks, build your favorites and keep your own gallery up to date."
      title="Welcome back"
      subtitle="Log in to pick up where you left off."
    >
      <form className="auth__form" onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label htmlFor="login-email">Email</label>
          <input
            id="login-email"
            className="input"
            type="email"
            placeholder="you@example.com"
            autoComplete="email"
            value={form.email}
            onChange={update('email')}
          />
        </div>

        <div className="field">
          <label htmlFor="login-password">Password</label>
          <PasswordInput id="login-password" value={form.password} onChange={update('password')} autoComplete="current-password" />
        </div>

        <button type="submit" className="btn btn-primary btn-block" disabled={busy}>
          {busy ? 'Logging in…' : 'Login'}
        </button>

        <div className="auth__divider">or</div>

        <button type="button" className="btn btn-ghost btn-block" onClick={handleGoogle} disabled={busy}>
          <FaGoogle aria-hidden="true" /> Continue with Google
        </button>
      </form>

      <p className="auth__switch">
        New to Artify? <Link to="/register">Create an account</Link>
      </p>
    </AuthShell>
  );
}
