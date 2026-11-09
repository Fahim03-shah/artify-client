import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import Avatar from '../components/Avatar';
import ArtCard from '../components/ArtCard';
import Spinner from '../components/Spinner';
import StateMessage from '../components/StateMessage';
import { useAuth } from '../context/AuthContext';
import { useApi } from '../hooks/useApi';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { api } from '../lib/api';
import { formatCount } from '../lib/format';

export default function ArtistProfile() {
  const { userId } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const profile = useApi(`/artists/${userId}`);
  const works = useApi(`/artists/${userId}/artworks`);
  useDocumentTitle(profile.data?.name || 'Artist');

  const [editingBio, setEditingBio] = useState(false);
  const [bio, setBio] = useState('');
  const [busy, setBusy] = useState(false);

  const artist = profile.data;

  const toggleFollow = async () => {
    if (!user) {
      toast.error('Please log in to follow artists.');
      navigate('/login', { state: { from: { pathname: `/artists/${userId}` } } });
      return;
    }
    setBusy(true);
    try {
      const result = await api.post(`/artists/${userId}/follow`);
      profile.setData((current) => ({ ...current, isFollowing: result.following, followers: result.followers }));
      toast.success(result.following ? `You are now following ${artist.name}.` : `You unfollowed ${artist.name}.`);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setBusy(false);
    }
  };

  const saveBio = async (event) => {
    event.preventDefault();
    setBusy(true);
    try {
      const result = await api.put('/artists/me/bio', { bio });
      profile.setData((current) => ({ ...current, bio: result.bio }));
      setEditingBio(false);
      toast.success('Your bio was saved.');
    } catch (error) {
      toast.error(error.message);
    } finally {
      setBusy(false);
    }
  };

  if (profile.loading) return <Spinner label="Visiting the studio…" page />;

  if (profile.error || !artist) {
    return (
      <div className="container section">
        <StateMessage title="We could not find this artist" text={profile.error || 'The profile may have moved.'}>
          <Link to="/explore" className="btn btn-primary">
            Back to Explore
          </Link>
        </StateMessage>
      </div>
    );
  }

  return (
    <div className="container section">
      <div className="profile">
        <Avatar src={artist.photo} name={artist.name} size={140} />
        <div>
          <h1 className="profile__name">{artist.name}</h1>

          {editingBio ? (
            <form className="bio-editor" onSubmit={saveBio}>
              <label className="sr-only" htmlFor="bio">
                Your bio
              </label>
              <textarea
                id="bio"
                className="textarea"
                maxLength={400}
                value={bio}
                onChange={(event) => setBio(event.target.value)}
                placeholder="Tell visitors about your style, your tools and what inspires you."
              />
              <div className="profile__actions" style={{ marginTop: 0 }}>
                <button type="submit" className="btn btn-primary btn-sm" disabled={busy}>
                  Save bio
                </button>
                <button type="button" className="btn btn-ghost btn-sm" onClick={() => setEditingBio(false)}>
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            <p className="profile__bio">
              {artist.bio || (artist.isSelf ? 'You have not written a bio yet.' : 'This artist has not written a bio yet.')}
            </p>
          )}

          <div className="profile__stats">
            <div>
              <strong>{artist.artworks}</strong>
              <span>Artworks</span>
            </div>
            <div>
              <strong>{formatCount(artist.likes)}</strong>
              <span>Likes</span>
            </div>
            <div>
              <strong>{formatCount(artist.followers)}</strong>
              <span>Followers</span>
            </div>
          </div>

          <div className="profile__actions">
            {artist.isSelf ? (
              !editingBio && (
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={() => {
                    setBio(artist.bio || '');
                    setEditingBio(true);
                  }}
                >
                  Edit bio
                </button>
              )
            ) : (
              <button
                type="button"
                className={`btn ${artist.isFollowing ? 'btn-ghost' : 'btn-primary'}`}
                onClick={toggleFollow}
                disabled={busy}
              >
                {artist.isFollowing ? 'Following' : 'Follow'}
              </button>
            )}
          </div>
        </div>
      </div>

      <div style={{ marginTop: 56 }}>
        <h2 className="section-title" style={{ marginBottom: 28 }}>
          Gallery
        </h2>

        {works.loading && <Spinner />}
        {works.error && <StateMessage title="We could not load this gallery" text={works.error} />}
        {works.data && works.data.length === 0 && (
          <StateMessage title="No public artworks yet" text="This artist has not shared anything publicly so far." />
        )}
        {works.data && works.data.length > 0 && (
          <div className="grid-art">
            {works.data.map((art) => (
              <ArtCard key={art._id} art={art} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
