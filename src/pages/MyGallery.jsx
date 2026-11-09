import { useState } from 'react';
import { Link } from 'react-router-dom';
import Swal from 'sweetalert2';
import toast from 'react-hot-toast';
import ArtCard from '../components/ArtCard';
import ArtworkForm from '../components/ArtworkForm';
import Modal from '../components/Modal';
import Spinner from '../components/Spinner';
import StateMessage from '../components/StateMessage';
import { useApi } from '../hooks/useApi';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { api } from '../lib/api';

export default function MyGallery() {
  useDocumentTitle('My Gallery');
  const { data, loading, error, reload, setData } = useApi('/artworks/mine');
  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);

  const handleDelete = async (art) => {
    const accent = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#cf4627';
    const result = await Swal.fire({
      title: 'Remove this artwork?',
      text: `“${art.title}” will be deleted from your gallery and from everyone’s favorites. This cannot be undone.`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, delete it',
      cancelButtonText: 'Keep it',
      confirmButtonColor: accent,
      reverseButtons: true,
      focusCancel: true,
    });
    if (!result.isConfirmed) return;

    try {
      await api.del(`/artworks/${art._id}`);
      setData((current) => current.filter((item) => item._id !== art._id));
      toast.success('Artwork deleted.');
    } catch (err) {
      toast.error(err.message);
    }
  };

  const handleUpdate = async (values) => {
    setSaving(true);
    try {
      const updated = await api.put(`/artworks/${editing._id}`, {
        ...values,
        price: values.price === '' ? null : Number(values.price),
      });
      setData((current) => current.map((item) => (item._id === updated._id ? { ...item, ...updated } : item)));
      setEditing(null);
      toast.success('Artwork updated successfully.');
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <>
      <header className="page-head">
        <div className="container">
          <p className="section-eyebrow">My Gallery</p>
          <h1 className="section-title">Your exhibition</h1>
          <p className="section-sub">Everything you have shared, public and private. Edit details or take a piece down any time.</p>
        </div>
      </header>

      <div className="section">
        <div className="container">
          {loading && <Spinner label="Opening your gallery…" />}

          {error && (
            <StateMessage title="We could not load your gallery" text={error}>
              <button type="button" className="btn btn-primary" onClick={reload}>
                Try again
              </button>
            </StateMessage>
          )}

          {data && data.length === 0 && (
            <StateMessage title="Your gallery is empty" text="Share your first artwork and it will appear right here.">
              <Link to="/add-artwork" className="btn btn-primary">
                Add Artwork
              </Link>
            </StateMessage>
          )}

          {data && data.length > 0 && (
            <div className="grid-art">
              {data.map((art) => (
                <ArtCard
                  key={art._id}
                  art={art}
                  tag={
                    <span className={`visibility-tag${art.visibility === 'Private' ? ' is-private' : ''}`}>
                      {art.visibility}
                    </span>
                  }
                  extra={
                    <>
                      <button type="button" className="btn btn-ghost btn-sm" onClick={() => setEditing(art)}>
                        Update
                      </button>
                      <button type="button" className="btn btn-danger btn-sm" onClick={() => handleDelete(art)}>
                        Delete
                      </button>
                    </>
                  }
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {editing && (
        <Modal title="Update artwork" onClose={() => !saving && setEditing(null)}>
          <ArtworkForm
            initial={{ ...editing, price: editing.price ?? '', dimensions: editing.dimensions || '' }}
            submitLabel="Save changes"
            busy={saving}
            onSubmit={handleUpdate}
            onCancel={() => setEditing(null)}
          />
        </Modal>
      )}
    </>
  );
}
