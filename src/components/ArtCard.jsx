import { Link } from 'react-router-dom';
import { FaHeart } from 'react-icons/fa6';
import Avatar from './Avatar';
import { FALLBACK_IMAGE } from '../lib/constants';
import { formatDate } from '../lib/format';

/**
 * Artwork card used on every page. The image ratio, width and height are fixed in
 * CSS so every card in a grid is the same size. `extra` renders more buttons
 * (update, delete, unfavorite) below the View Details button.
 */
export default function ArtCard({ art, badge, tag, extra }) {
  const detailsPath = `/artworks/${art._id}`;

  return (
    <article className="art-card">
      <Link to={detailsPath} className="art-card__media" tabIndex={-1} aria-hidden="true">
        <img
          src={art.imageUrl}
          alt=""
          loading="lazy"
          onError={(event) => {
            event.currentTarget.src = FALLBACK_IMAGE;
          }}
        />
        <span className="art-card__chip">{art.category}</span>
        {badge && <span className="art-card__badge">{badge}</span>}
        {tag}
      </Link>

      <div className="art-card__body">
        <h3 className="art-card__title" title={art.title}>
          {art.title}
        </h3>

        <Link to={`/artists/${art.userId}`} className="art-card__artist">
          <Avatar src={art.userPhoto} name={art.userName} size={26} />
          <span>{art.userName}</span>
        </Link>

        <div className="art-card__meta">
          <span className="like-count" aria-label={`${art.likes ?? 0} likes`}>
            <FaHeart aria-hidden="true" /> {art.likes ?? 0}
          </span>
          <span>{formatDate(art.createdAt)}</span>
        </div>

        <div className={`art-card__actions${extra ? ' art-card__actions--split' : ''}`}>
          <Link to={detailsPath} className={`btn btn-primary${extra ? ' art-card__wide' : ''}`}>
            View Details
          </Link>
          {extra}
        </div>
      </div>
    </article>
  );
}
