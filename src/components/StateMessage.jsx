/** A friendly block for empty lists and errors, with an optional action button. */
export default function StateMessage({ icon, title, text, children }) {
  return (
    <div className="state">
      {icon && <div className="state__icon">{icon}</div>}
      <h2 className="state__title">{title}</h2>
      {text && <p className="state__text">{text}</p>}
      {children}
    </div>
  );
}
