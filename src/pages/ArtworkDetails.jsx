import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FaArrowLeft, FaHeart, FaRegHeart, FaBookmark, FaRegBookmark } from 'react-icons/fa6';
import Avatar from '../components/Avatar';
import Spinner from '../components/Spinner';
import StateMessage from '../components/StateMessage';
import { useApi } from '../hooks/useApi';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { api } from '../lib/api';
import { FALLBACK_IMAGE } from '../lib/constants';
import { formatDate, formatPrice } from '../lib/format';

export default function ArtworkDetails() {
  const { id } = useParams();
  const { data: art, loading, error, reload } = useApi(`/artworks/${id}`);
  useDocumentTitle(art?.title || 'Artwork');

  const [likes, setLikes] = useState(0);
  const [liked, setLiked] = useState(false);
  const [favorited, setFavorited] = useState(false);
  const [busy, setBusy] = useState({ like: false, favorite: false });

  useEffect(() => {
    if (!art) return undefined;
    setLikes(art.likes ?? 0);
    setLiked(Boolean(art.likedByMe));

    let active = true;
    api
      .get(`/favorites/status/${art._id}`)
      .then((result) => active && setFavorited(result.favorited))
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [art]);

  const toggleLike = async () => {
    setBusy((current) => ({ ...current, like: true }));
    try {
      const result = await api.post(`/artworks/${id}/like`);
      setLikes(result.likes);
      setLiked(result.liked);
      toast.success(result.liked ? 'You liked this artwork.' : 'Your like was removed.');
    } catch (err) {
      toast.error(err.message);
    } finally {
      setBusy((current) => ({ ...current, like: false }));
    }
  };

  const toggleFavorite = async () => {
    setBusy((current) => ({ ...current, favorite: true }));
    try {
      if (favorited) {
        await api.del(`/favorites/${id}`);
        setFavorited(false);
        toast.success('Removed from your favorites.');
      } else {
        await api.post('/favorites', { artworkId: id });
        setFavorited(true);
        toast.success('Saved to your favorites.');
      }
    } catch (err) {
      toast.error(err.message);
    } finally {
      setBusy((current) => ({ ...current, favorite: false }));
    }
  };

  if (loading) return <Spinner label="Opening the artwork…" page />;

  if (error || !art) {
    return (
      <div className="container section">
        <StateMessage title="We could not open this artwork" text={error || 'It may have been removed or made private.'}>
          <div className="details__actions" style={{ margin: 0 }}>
            <button type="button" className="btn btn-primary" onClick={reload}>
              Try again
            </button>
            <Link to="/explore" className="btn btn-ghost">
              Back to Explore
            </Link>
          </div>
        </StateMessage>
      </div>
    );
  }

  const facts = [
    ['Category', art.category],
    ['Medium / Tools', art.medium],
    ['Dimensions', art.dimensions],
    ['Price', formatPrice(art.price)],
    ['Shared on', formatDate(art.createdAt)],
    ['Visibility', art.visibility],
  ].filter(([, value]) => value);

  return (
    <div className="container">
      <Link to="/explore" className="back-link">
        <FaArrowLeft aria-hidden="true" /> Back to Explore
      </Link>

      <div className="details">
        <div className="details__media">
          <img
            src={art.imageUrl}
            alt={`${art.title} by ${art.userName}`}
            onError={(event) => {
              event.currentTarget.src = FALLBACK_IMAGE;
            }}
          />
        </div>

        <div>
          <span className="chip chip--accent">{art.category}</span>
          <h1 className="details__title">{art.title}</h1>
          <Link to={`/artists/${art.artist.userId}`} className="details__by">
            <Avatar src={art.userPhoto} name={art.userName} size={34} />
            <span>by {art.userName}</span>
          </Link>

          <div className="details__actions">
            <button
              type="button"
              className={`btn ${liked ? 'btn-primary' : 'btn-ghost'}`}
              onClick={toggleLike}
              disabled={busy.like}
              aria-pressed={liked}
              data-tooltip-id="app-tooltip"
              data-tooltip-content={liked ? 'Tap to take your like back' : 'Show the artist some love'}
            >
              {liked ? <FaHeart aria-hidden="true" /> : <FaRegHeart aria-hidden="true" />} {liked ? 'Liked' : 'Like'} · {likes}
            </button>
            <button
              type="button"
              className={`btn ${favorited ? 'btn-primary' : 'btn-ghost'}`}
              onClick={toggleFavorite}
              disabled={busy.favorite}
              aria-pressed={favorited}
              data-tooltip-id="app-tooltip"
              data-tooltip-content={favorited ? 'Remove from your favorites' : 'Keep it in your favorites wall'}
            >
              {favorited ? <FaBookmark aria-hidden="true" /> : <FaRegBookmark aria-hidden="true" />}{' '}
              {favorited ? 'In Favorites' : 'Add to Favorites'}
            </button>
          </div>

          <dl className="facts">
            {facts.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>

          <div className="details__desc">
            <h2>About this piece</h2>
            <p>{art.description}</p>
          </div>

          <div className="artist-box">
            <Avatar src={art.artist.photo} name={art.artist.name} size={64} />
            <div className="artist-box__info">
              <p className="artist-box__label">The artist</p>
              <p className="artist-box__name">{art.artist.name}</p>
              <p className="artist-box__count">
                {art.artist.totalArtworks} public {art.artist.totalArtworks === 1 ? 'artwork' : 'artworks'}
              </p>
            </div>
            <Link to={`/artists/${art.artist.userId}`} className="btn btn-ghost btn-sm">
              View Profile
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
