import { Link } from 'react-router-dom';
import { FaEnvelope, FaFacebookF, FaInstagram, FaLinkedinIn, FaPhone, FaXTwitter } from 'react-icons/fa6';
import Logo from './Logo';
import { SITE } from '../lib/constants';

const SOCIALS = [
  { label: 'Artify on X', href: 'https://x.com', icon: FaXTwitter },
  { label: 'Artify on Instagram', href: 'https://www.instagram.com', icon: FaInstagram },
  { label: 'Artify on Facebook', href: 'https://www.facebook.com', icon: FaFacebookF },
  { label: 'Artify on LinkedIn', href: 'https://www.linkedin.com', icon: FaLinkedinIn },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div>
          <Logo />
          <p className="footer__blurb">{SITE.tagline} Share your work, wander through other galleries and keep the pieces that stay with you.</p>
          <div className="socials">
            {SOCIALS.map(({ label, href, icon: Icon }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}>
                <Icon />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h2 className="footer__heading">Explore</h2>
          <ul className="footer__list">
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/explore">Explore Artworks</Link>
            </li>
            <li>
              <Link to="/add-artwork">Share your art</Link>
            </li>
            <li>
              <Link to="/my-favorites">Your favorites</Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="footer__heading">Contact</h2>
          <ul className="footer__list">
            <li>
              <FaEnvelope aria-hidden="true" />
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            </li>
            <li>
              <FaPhone aria-hidden="true" />
              <a href={`tel:${SITE.phone.replace(/[^+\d]/g, '')}`}>{SITE.phone}</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="container footer__bottom">© {new Date().getFullYear()} Artify. Made for artists and the people who love their work.</div>
    </footer>
  );
}
