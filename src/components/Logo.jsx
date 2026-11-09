import { Link } from 'react-router-dom';

export default function Logo() {
  return (
    <Link to="/" className="logo" aria-label="Artify home">
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <rect width="64" height="64" rx="16" fill="var(--accent)" />
        <rect x="14" y="14" width="36" height="36" rx="4" fill="none" stroke="var(--accent-ink)" strokeWidth="4" />
        <circle cx="26" cy="27" r="4" fill="var(--accent-ink)" />
        <path d="M16 46l11-11 7 7 6-6 8 8z" fill="var(--accent-ink)" />
      </svg>
      <span>Artify</span>
    </Link>
  );
}
