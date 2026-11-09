export const CATEGORIES = [
  'Painting',
  'Digital Art',
  'Sketch',
  'Photography',
  'Sculpture',
  'Illustration',
  'Abstract',
  'Calligraphy',
  'Mixed Media',
];

export const SITE = {
  name: 'Artify',
  tagline: 'A gallery wall for everyone who makes things.',
  email: 'hello@artify.example',
  phone: '+1 (555) 010-0199',
};

// A neutral picture frame shown whenever an artwork image fails to load.
const fallbackSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600"><rect width="800" height="600" fill="#e9e1d4"/><rect x="250" y="170" width="300" height="260" rx="14" fill="none" stroke="#a89a86" stroke-width="12"/><circle cx="335" cy="255" r="26" fill="#a89a86"/><path d="M262 418l95-95 62 62 52-52 69 69z" fill="#a89a86"/></svg>`;
export const FALLBACK_IMAGE = `data:image/svg+xml;utf8,${encodeURIComponent(fallbackSvg)}`;
