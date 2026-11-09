import { Link } from 'react-router-dom';
import { Fade } from 'react-awesome-reveal';
import HeroSlider from '../components/HeroSlider';
import ArtCard from '../components/ArtCard';
import SectionHeading from '../components/SectionHeading';
import Spinner from '../components/Spinner';
import StateMessage from '../components/StateMessage';
import TopArtists from '../components/home/TopArtists';
import CommunityHighlights from '../components/home/CommunityHighlights';
import { useApi } from '../hooks/useApi';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useAuth } from '../context/AuthContext';

export default function Home() {
  useDocumentTitle('');
  const { user } = useAuth();
  const featured = useApi('/artworks/featured');
  const categories = useApi('/artworks/categories');

  return (
    <>
      <HeroSlider artworks={featured.data || []} />

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Featured Artworks"
            title="Fresh on the wall"
            subtitle="The six newest pieces shared by artists across the community."
            action={
              <Link to="/explore" className="btn btn-ghost">
                See all artworks
              </Link>
            }
          />

          {featured.loading && <Spinner />}

          {featured.error && (
            <StateMessage title="The wall is not loading" text={featured.error}>
              <button type="button" className="btn btn-primary" onClick={featured.reload}>
                Try again
              </button>
            </StateMessage>
          )}

          {featured.data && featured.data.length === 0 && (
            <StateMessage
              title="The wall is waiting for its first piece"
              text="No artworks have been shared yet. Add yours and start the exhibition."
            >
              <Link to="/add-artwork" className="btn btn-primary">
                Add Artwork
              </Link>
            </StateMessage>
          )}

          {featured.data && featured.data.length > 0 && (
            <div className="grid-art">
              {featured.data.map((art, index) => (
                <Fade key={art._id} triggerOnce delay={(index % 3) * 90} direction="up" className="reveal-fill">
                  <ArtCard art={art} />
                </Fade>
              ))}
            </div>
          )}
        </div>
      </section>

      <TopArtists />
      <CommunityHighlights />

      {categories.data && categories.data.length > 0 && (
        <section className="section section--tint">
          <div className="container">
            <SectionHeading
              eyebrow="Browse by medium"
              title="Find your kind of art"
              subtitle="Jump straight into the category that speaks to you."
            />
            <div className="category-grid">
              {categories.data.slice(0, 6).map((item, index) => (
                <Fade key={item.category} triggerOnce delay={index * 60} className="reveal-fill">
                  <Link
                    to={`/explore?category=${encodeURIComponent(item.category)}`}
                    className={`category-tile tile-${index % 3}`}
                  >
                    <strong>{item.category}</strong>
                    <span>
                      {item.count} {item.count === 1 ? 'artwork' : 'artworks'}
                    </span>
                  </Link>
                </Fade>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section">
        <div className="container">
          <div className="cta">
            <div>
              <h2 className="section-title">Your work deserves a wall.</h2>
              <p>
                Upload a piece in under a minute, choose whether it is public or private, and let the community find it.
              </p>
            </div>
            <Link to={user ? '/add-artwork' : '/register'} className="btn btn-primary">
              {user ? 'Add Artwork' : 'Join Artify'}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
