import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import ArtCard from '../components/ArtCard';
import Spinner from '../components/Spinner';
import StateMessage from '../components/StateMessage';
import { useApi } from '../hooks/useApi';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { api } from '../lib/api';

export default function MyFavorites() {
  useDocumentTitle('My Favorites');
  const { data, loading, error, reload, setData } = useApi('/favorites');

  const unfavorite = async (art) => {
    try {
      await api.del(`/favorites/${art._id}`);
      setData((current) => current.filter((item) => item._id !== art._id));
      toast.success(`“${art.title}” was removed from your favorites.`);
    } catch (err) {
      toast.error(err.message);
    }
  };

  return (
    <>
      <header className="page-head">
        <div className="container">
          <p className="section-eyebrow">My Favorites</p>
          <h1 className="section-title">The pieces you keep coming back to</h1>
          <p className="section-sub">Your personal collection. Unfavorite anything that no longer fits the wall.</p>
        </div>
      </header>

      <div className="section">
        <div className="container">
          {loading && <Spinner label="Fetching your collection…" />}

          {error && (
            <StateMessage title="We could not load your favorites" text={error}>
              <button type="button" className="btn btn-primary" onClick={reload}>
                Try again
              </button>
            </StateMessage>
          )}

          {data && data.length === 0 && (
            <StateMessage
              title="No favorites yet"
              text="Open an artwork and choose Add to Favorites to start your collection."
            >
              <Link to="/explore" className="btn btn-primary">
                Explore Artworks
              </Link>
            </StateMessage>
          )}

          {data && data.length > 0 && (
            <div className="grid-art">
              {data.map((art) => (
                <ArtCard
                  key={art._id}
                  art={art}
                  extra={
                    <button type="button" className="btn btn-danger btn-sm" onClick={() => unfavorite(art)}>
                      Unfavorite
                    </button>
                  }
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
