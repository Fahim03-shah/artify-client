export default function Spinner({ label = 'Hanging the gallery…', page = false }) {
  return (
    <div className={`spinner-wrap${page ? ' spinner-wrap--page' : ''}`} role="status" aria-live="polite">
      <div className="spinner" />
      <p>{label}</p>
    </div>
  );
}
