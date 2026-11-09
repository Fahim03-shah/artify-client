import { Link } from 'react-router-dom';
import { Fade } from 'react-awesome-reveal';
import Avatar from '../Avatar';
import SectionHeading from '../SectionHeading';
import Spinner from '../Spinner';
import StateMessage from '../StateMessage';
import { useApi } from '../../hooks/useApi';
import { formatCount } from '../../lib/format';

export default function TopArtists() {
  const { data, loading, error, reload } = useApi('/artists/top?limit=4');

  return (
    <section className="section section--tint">
      <div className="container">
        <SectionHeading
          eyebrow="Top Artists of the Week"
          title="The names everyone is talking about"
          subtitle="Ranked by the appreciation their public work has collected from the community."
        />

        {loading && <Spinner label="Finding this week’s stars…" />}

        {error && (
          <StateMessage title="We could not load the artists" text={error}>
            <button type="button" className="btn btn-primary" onClick={reload}>
              Try again
            </button>
          </StateMessage>
        )}

        {data && data.length === 0 && (
          <StateMessage
            title="No artists on the wall yet"
            text="Share the first artwork and your name could be the one that appears here."
          >
            <Link to="/add-artwork" className="btn btn-primary">
              Add Artwork
            </Link>
          </StateMessage>
        )}

        {data && data.length > 0 && (
          <div className="artists-grid">
            {data.map((artist, index) => (
              <Fade key={artist.userId} triggerOnce delay={index * 90} className="reveal-fill">
                <article className="artist-card">
                  <span className="artist-card__rank">#{index + 1}</span>
                  <Avatar src={artist.photo} name={artist.name} size={96} />
                  <h3 className="artist-card__name" title={artist.name}>
                    {artist.name}
                  </h3>
                  <p className="artist-card__stats">
                    {artist.artworks} {artist.artworks === 1 ? 'artwork' : 'artworks'} · {formatCount(artist.likes)} likes
                  </p>
                  <Link to={`/artists/${artist.userId}`} className="btn btn-ghost btn-sm">
                    View Profile
                  </Link>
                </article>
              </Fade>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
