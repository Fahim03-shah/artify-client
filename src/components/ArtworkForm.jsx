import { useState } from 'react';
import toast from 'react-hot-toast';
import { CATEGORIES } from '../lib/constants';

const EMPTY = {
  imageUrl: '',
  title: '',
  category: '',
  medium: '',
  description: '',
  dimensions: '',
  price: '',
  visibility: 'Public',
};

const isHttpUrl = (value) => {
  try {
    const url = new URL(value);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
};

function validate(values) {
  const errors = {};
  if (!isHttpUrl(values.imageUrl.trim())) errors.imageUrl = 'Paste a valid image link that starts with http:// or https://';
  if (values.title.trim().length < 2) errors.title = 'Give your artwork a title (at least 2 characters).';
  if (values.title.trim().length > 120) errors.title = 'Keep the title under 120 characters.';
  if (!CATEGORIES.includes(values.category)) errors.category = 'Choose a category.';
  if (values.medium.trim().length < 2) errors.medium = 'Tell us which medium or tools you used.';
  if (values.description.trim().length < 10) errors.description = 'Write at least a sentence (10 characters) about the piece.';
  if (values.description.trim().length > 2000) errors.description = 'Keep the description under 2000 characters.';
  if (values.dimensions.trim().length > 60) errors.dimensions = 'Dimensions can be at most 60 characters.';
  if (values.price !== '' && (!Number.isFinite(Number(values.price)) || Number(values.price) < 0)) {
    errors.price = 'Enter a price of 0 or more, or leave it empty.';
  }
  return errors;
}

/**
 * Shared by the Add Artwork page and the Update modal.
 * `owner` shows the read-only user name and email (add page only).
 */
export default function ArtworkForm({ initial, owner, onSubmit, submitLabel, busy, onCancel, onImageChange }) {
  const [values, setValues] = useState({ ...EMPTY, ...initial });
  const [errors, setErrors] = useState({});

  const update = (name) => (event) => {
    const { value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
    if (name === 'imageUrl') onImageChange?.(value);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const found = validate(values);
    setErrors(found);
    const first = Object.values(found).find(Boolean);
    if (first) {
      toast.error(first);
      return;
    }
    onSubmit({
      ...values,
      imageUrl: values.imageUrl.trim(),
      title: values.title.trim(),
      medium: values.medium.trim(),
      description: values.description.trim(),
      dimensions: values.dimensions.trim(),
    });
  };

  const field = (name, label, control, { full = false, hint } = {}) => (
    <div className={`field${full ? ' field--full' : ''}${errors[name] ? ' has-error' : ''}`}>
      <label htmlFor={`art-${name}`}>
        {label} {hint && <span className="field__hint">{hint}</span>}
      </label>
      {control}
      {errors[name] && <p className="field__error">{errors[name]}</p>}
    </div>
  );

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="form-grid">
        {field(
          'imageUrl',
          'Image URL',
          <input
            id="art-imageUrl"
            className="input"
            type="url"
            placeholder="https://example.com/my-artwork.jpg"
            value={values.imageUrl}
            onChange={update('imageUrl')}
          />,
          { full: true },
        )}

        {field(
          'title',
          'Title',
          <input id="art-title" className="input" placeholder="Name your artwork" value={values.title} onChange={update('title')} />,
        )}

        {field(
          'category',
          'Category',
          <select id="art-category" className="select" value={values.category} onChange={update('category')}>
            <option value="">Choose a category</option>
            {CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>,
        )}

        {field(
          'medium',
          'Medium / Tools',
          <input
            id="art-medium"
            className="input"
            placeholder="Oil on canvas, Procreate, charcoal…"
            value={values.medium}
            onChange={update('medium')}
          />,
        )}

        {field(
          'visibility',
          'Visibility',
          <select id="art-visibility" className="select" value={values.visibility} onChange={update('visibility')}>
            <option value="Public">Public (everyone can see it)</option>
            <option value="Private">Private (only you can see it)</option>
          </select>,
        )}

        {field(
          'dimensions',
          'Dimensions',
          <input
            id="art-dimensions"
            className="input"
            placeholder="e.g. 60 x 40 cm"
            value={values.dimensions}
            onChange={update('dimensions')}
          />,
          { hint: '(optional)' },
        )}

        {field(
          'price',
          'Price in USD',
          <input
            id="art-price"
            className="input"
            type="number"
            min="0"
            step="any"
            inputMode="decimal"
            placeholder="Leave empty if not for sale"
            value={values.price}
            onChange={update('price')}
          />,
          { hint: '(optional)' },
        )}

        {field(
          'description',
          'Description',
          <textarea
            id="art-description"
            className="textarea"
            placeholder="What inspired this piece? What should people notice?"
            value={values.description}
            onChange={update('description')}
          />,
          { full: true },
        )}

        {owner && (
          <>
            <div className="field">
              <label htmlFor="art-userName">User Name</label>
              <input id="art-userName" className="input" value={owner.name} readOnly />
            </div>
            <div className="field">
              <label htmlFor="art-userEmail">User Email</label>
              <input id="art-userEmail" className="input" value={owner.email} readOnly />
            </div>
          </>
        )}
      </div>

      <div className="form-actions">
        {onCancel && (
          <button type="button" className="btn btn-ghost" onClick={onCancel} disabled={busy}>
            Cancel
          </button>
        )}
        <button type="submit" className="btn btn-primary" disabled={busy}>
          {busy ? 'Saving…' : submitLabel}
        </button>
      </div>
    </form>
  );
}
