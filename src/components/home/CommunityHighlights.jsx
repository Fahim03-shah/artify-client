import { Link } from 'react-router-dom';
import { Fade } from 'react-awesome-reveal';
import { FaHeart } from 'react-icons/fa6';
import SectionHeading from '../SectionHeading';
import Spinner from '../Spinner';
import { useApi } from '../../hooks/useApi';
import { FALLBACK_IMAGE } from '../../lib/constants';

export default function CommunityHighlights() {
  const { data, loading, error } = useApi('/artworks/trending');

  return (
    <section className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Community Highlights"
          title="Most loved by the community"
          subtitle="The pieces that collected the most hearts. Open one and tell the artist what it made you feel."
        />

        {loading && <Spinner label="Gathering the crowd favorites…" />}
        {error && <p className="results-note">The highlights are resting for a moment. Please refresh to try again.</p>}

        {data && data.length === 0 && (
          <p className="results-note">Hearts have not been given out yet. Be the first to appreciate a piece.</p>
        )}

        {data && data.length > 0 && (
          <div className="highlight-list">
            {data.map((art, index) => (
              <Fade key={art._id} triggerOnce delay={index * 80} direction="up" className="reveal-fill">
                <Link to={`/artworks/${art._id}`} className="highlight">
                  <img
                    src={art.imageUrl}
                    alt={`${art.title} by ${art.userName}`}
                    loading="lazy"
                    onError={(event) => {
                      event.currentTarget.src = FALLBACK_IMAGE;
                    }}
                  />
                  <div className="highlight__body">
                    <span className="chip chip--accent">{art.category}</span>
                    <h3 className="highlight__title" title={art.title}>
                      {art.title}
                    </h3>
                    <p className="highlight__by">by {art.userName}</p>
                    <div className="highlight__row">
                      <span className="like-count">
                        <FaHeart aria-hidden="true" /> {art.likes ?? 0}
                      </span>
                    </div>
                  </div>
                </Link>
              </Fade>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
