# Artify

**Live site:** https://artify-gallery.netlify.app *(replace with your deployed URL)*

Artify is an online art-sharing platform where artists upload and display their work, explore other artists' galleries, curate favorites and show appreciation. Warm gallery-wall design, clean navigation and a dark mode for late-night browsing.

## Features

- **Gallery-style home page** with a three-slide banner (typewriter headline), six most recent artworks, Top Artists of the Week, Community Highlights and category tiles
- **Explore Artworks** with search by title or artist, filter by category and sort by newest or most liked, all kept in the URL so results can be shared
- **Like system** powered by MongoDB `$inc`, `$push` and `$pull`: like once, take it back any time
- **Favorites**: save artworks to a personal collection and unfavorite them from My Favorites
- **My Gallery** with update (pre-filled modal) and delete (confirmation dialog), including public and private artworks
- **Artist profiles** with bio, total artworks, likes and follow / unfollow
- **Firebase authentication** with email and password plus Google sign in, password rules (upper case, lower case, 6+ characters) and a session that survives reloads on private routes
- **Dark / light theme** saved in `localStorage` and applied before first paint
- **Fully responsive** layout with equal-size cards, toast and SweetAlert feedback (no browser alerts) and a custom 404 page without navbar or footer

## Tech stack

React 18, Vite, React Router, Firebase Authentication, react-hot-toast, SweetAlert2, React Simple Typewriter, React Awesome Reveal, React Tooltip, React Icons. Backend: Express + MongoDB (see the server repository).

## Run locally

```bash
npm install
cp .env.example .env    # add your Firebase keys and the server URL
npm run dev
```

## Deploy

- `npm run build` creates `dist/`. `public/_redirects` (Netlify) and `firebase.json` (Firebase Hosting) rewrite every route to `index.html`, so reloading any page works.
- On Netlify or Surge, add your live domain to **Firebase console > Authentication > Settings > Authorized domains**, otherwise Google sign in is blocked.
- Set `VITE_API_URL` to your deployed Vercel server URL.
