import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { FaCheck, FaGoogle } from 'react-icons/fa6';
import toast from 'react-hot-toast';
import AuthShell from '../components/AuthShell';
import PasswordInput from '../components/PasswordInput';
import { useAuth } from '../context/AuthContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { authErrorMessage } from '../lib/authErrors';

const RULES = [
  { id: 'upper', label: 'One uppercase letter', test: (value) => /[A-Z]/.test(value) },
  { id: 'lower', label: 'One lowercase letter', test: (value) => /[a-z]/.test(value) },
  { id: 'length', label: 'At least 6 characters', test: (value) => value.length >= 6 },
];

const isHttpUrl = (value) => {
  try {
    const url = new URL(value);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
};

export default function Register() {
  useDocumentTitle('Register');
  const { user, register, loginWithGoogle } = useAuth();
  const [form, setForm] = useState({ name: '', email: '', photoURL: '', password: '' });
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);

  if (user) return <Navigate to="/" replace />;

  const update = (name) => (event) => {
    setForm((current) => ({ ...current, [name]: event.target.value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
  };

  const validate = () => {
    const found = {};
    if (form.name.trim().length < 2) found.name = 'Please tell us your name.';
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) found.email = 'Enter a valid email address.';
    if (form.photoURL.trim() && !isHttpUrl(form.photoURL.trim())) found.photoURL = 'Use a link that starts with http:// or https://';
    if (!RULES.every((rule) => rule.test(form.password))) {
      found.password = 'Your password needs an uppercase letter, a lowercase letter and at least 6 characters.';
    }
    return found;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const found = validate();
    setErrors(found);
    const first = Object.values(found).find(Boolean);
    if (first) {
      toast.error(first);
      return;
    }

    setBusy(true);
    try {
      await register({
        name: form.name.trim(),
        email: form.email.trim(),
        password: form.password,
        photoURL: form.photoURL.trim(),
      });
      toast.success(`Welcome to Artify, ${form.name.trim().split(' ')[0]}! Your account is ready.`);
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
      toast.success('Signed up with Google. Welcome to Artify!');
    } catch (error) {
      toast.error(authErrorMessage(error));
    } finally {
      setBusy(false);
    }
  };

  return (
    <AuthShell
      quote="Your work deserves a wall, and people who stop to look."
      note="Join Artify to upload your pieces, follow artists you admire and collect favorites."
      title="Create your account"
      subtitle="It takes less than a minute."
    >
      <form className="auth__form" onSubmit={handleSubmit} noValidate>
        <div className={`field${errors.name ? ' has-error' : ''}`}>
          <label htmlFor="reg-name">Name</label>
          <input id="reg-name" className="input" placeholder="Your full name" autoComplete="name" value={form.name} onChange={update('name')} />
          {errors.name && <p className="field__error">{errors.name}</p>}
        </div>

        <div className={`field${errors.email ? ' has-error' : ''}`}>
          <label htmlFor="reg-email">Email</label>
          <input
            id="reg-email"
            className="input"
            type="email"
            placeholder="you@example.com"
            autoComplete="email"
            value={form.email}
            onChange={update('email')}
          />
          {errors.email && <p className="field__error">{errors.email}</p>}
        </div>

        <div className={`field${errors.photoURL ? ' has-error' : ''}`}>
          <label htmlFor="reg-photo">
            Photo URL <span className="field__hint">(optional)</span>
          </label>
          <input
            id="reg-photo"
            className="input"
            type="url"
            placeholder="https://example.com/my-photo.jpg"
            value={form.photoURL}
            onChange={update('photoURL')}
          />
          {errors.photoURL && <p className="field__error">{errors.photoURL}</p>}
        </div>

        <div className={`field${errors.password ? ' has-error' : ''}`}>
          <label htmlFor="reg-password">Password</label>
          <PasswordInput
            id="reg-password"
            placeholder="Create a password"
            autoComplete="new-password"
            value={form.password}
            onChange={update('password')}
          />
          <ul className="rules" aria-label="Password requirements">
            {RULES.map((rule) => (
              <li key={rule.id} className={rule.test(form.password) ? 'is-ok' : ''}>
                <FaCheck aria-hidden="true" /> {rule.label}
              </li>
            ))}
          </ul>
        </div>

        <button type="submit" className="btn btn-primary btn-block" disabled={busy}>
          {busy ? 'Creating account…' : 'Register'}
        </button>

        <div className="auth__divider">or</div>

        <button type="button" className="btn btn-ghost btn-block" onClick={handleGoogle} disabled={busy}>
          <FaGoogle aria-hidden="true" /> Sign up with Google
        </button>
      </form>

      <p className="auth__switch">
        Already have an account? <Link to="/login">Login</Link>
      </p>
    </AuthShell>
  );
}
