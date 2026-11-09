import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import ArtworkForm from '../components/ArtworkForm';
import { useAuth } from '../context/AuthContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { api } from '../lib/api';
import { FALLBACK_IMAGE } from '../lib/constants';

export default function AddArtwork() {
  useDocumentTitle('Add Artwork');
  const { user } = useAuth();
  const navigate = useNavigate();
  const [busy, setBusy] = useState(false);
  const [preview, setPreview] = useState('');

  const handleSubmit = async (values) => {
    setBusy(true);
    try {
      await api.post('/artworks', {
        ...values,
        price: values.price === '' ? null : Number(values.price),
        userName: user.displayName || 'Anonymous artist',
        userPhoto: user.photoURL || '',
      });
      toast.success('Your artwork is on the wall!');
      navigate('/my-gallery');
    } catch (error) {
      toast.error(error.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <header className="page-head">
        <div className="container">
          <p className="section-eyebrow">Add Artwork</p>
          <h1 className="section-title">Hang a new piece</h1>
          <p className="section-sub">Add the details below. You can change anything later from My Gallery.</p>
        </div>
      </header>

      <div className="container form-page">
        <div className="form-card">
          <ArtworkForm
            owner={{ name: user.displayName || 'Anonymous artist', email: user.email }}
            submitLabel="Add Artwork"
            busy={busy}
            onSubmit={handleSubmit}
            onImageChange={setPreview}
          />
        </div>

        <aside>
          <div className="form-card">
            <h2 className="art-card__title">Live preview</h2>
            <div className="image-preview" style={{ marginTop: 16 }}>
              {preview ? (
                <img
                  src={preview}
                  alt="Preview of your artwork"
                  onError={(event) => {
                    event.currentTarget.src = FALLBACK_IMAGE;
                  }}
                />
              ) : (
                <span>Your image appears here</span>
              )}
            </div>
            <p className="section-sub">
              Tip: use a direct link to the image file (ending in .jpg, .png or .webp) so it displays on every card.
            </p>
          </div>
        </aside>
      </div>
    </>
  );
}
