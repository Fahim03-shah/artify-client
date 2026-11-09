import { useEffect, useState } from 'react';

export default function Avatar({ src, name = '', size = 32, className = '' }) {
  const [failed, setFailed] = useState(false);

  useEffect(() => setFailed(false), [src]);

  const style = { width: size, height: size, fontSize: Math.round(size * 0.42) };

  if (!src || failed) {
    const initial = (name.trim()[0] || 'A').toUpperCase();
    return (
      <span className={`avatar avatar--fallback ${className}`} style={style} aria-hidden="true">
        {initial}
      </span>
    );
  }

  return (
    <img
      className={`avatar ${className}`}
      style={style}
      src={src}
      alt={name ? `${name}'s photo` : 'Profile photo'}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
    />
  );
}
