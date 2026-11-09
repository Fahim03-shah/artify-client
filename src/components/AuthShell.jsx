/** Two column layout shared by the login and register pages. */
export default function AuthShell({ quote, note, title, subtitle, children }) {
  return (
    <div className="auth">
      <aside className="auth__art" aria-hidden="true">
        <div className="auth__frame">
          <div />
        </div>
        <p className="auth__quote">{quote}</p>
        <p className="auth__note">{note}</p>
      </aside>

      <section className="auth__panel">
        <div className="auth__card">
          <h1 className="auth__title">{title}</h1>
          <p className="auth__sub">{subtitle}</p>
          {children}
        </div>
      </section>
    </div>
  );
}
