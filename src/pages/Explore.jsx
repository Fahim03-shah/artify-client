import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FaMagnifyingGlass } from 'react-icons/fa6';
import ArtCard from '../components/ArtCard';
import Spinner from '../components/Spinner';
import StateMessage from '../components/StateMessage';
import { useApi } from '../hooks/useApi';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { CATEGORIES } from '../lib/constants';

export default function Explore() {
  useDocumentTitle('Explore Artworks');
  const [params, setParams] = useSearchParams();
  const category = params.get('category') || 'All';
  const sort = params.get('sort') === 'popular' ? 'popular' : 'newest';
  const search = params.get('search') || '';

  // Typing updates this box instantly; the URL (and the request) follows after a short pause.
  const [term, setTerm] = useState(search);
  useEffect(() => setTerm(search), [search]);

  useEffect(() => {
    if (term.trim() === search) return undefined;
    const timer = setTimeout(() => {
      setParams(
        (current) => {
          const next = new URLSearchParams(current);
          if (term.trim()) next.set('search', term.trim());
          else next.delete('search');
          return next;
        },
        { replace: true },
      );
    }, 350);
    return () => clearTimeout(timer);
  }, [term, search, setParams]);

  const setParam = (name, value, fallback) =>
    setParams((current) => {
      const next = new URLSearchParams(current);
      if (value === fallback) next.delete(name);
      else next.set(name, value);
      return next;
    });

  const query = new URLSearchParams();
  if (search) query.set('search', search);
  if (category !== 'All') query.set('category', category);
  query.set('sort', sort);

  const { data, loading, error, reload } = useApi(`/artworks?${query.toString()}`);
  const filtered = Boolean(search) || category !== 'All';

  return (
    <>
      <header className="page-head">
        <div className="container">
          <p className="section-eyebrow">Explore Artworks</p>
          <h1 className="section-title">Walk through every gallery</h1>
          <p className="section-sub">Search by title or artist, narrow things down by category and find your next favorite.</p>
        </div>
      </header>

      <div className="section">
        <div className="container">
          <div className="toolbar">
            <div className="toolbar__row">
              <div className="search">
                <FaMagnifyingGlass aria-hidden="true" />
                <input
                  type="search"
                  className="input"
                  placeholder="Search by artwork title or artist name"
                  aria-label="Search artworks by title or artist"
                  value={term}
                  onChange={(event) => setTerm(event.target.value)}
                />
              </div>
              <select
                className="select"
                aria-label="Sort artworks"
                value={sort}
                onChange={(event) => setParam('sort', event.target.value, 'newest')}
              >
                <option value="newest">Newest first</option>
                <option value="popular">Most liked</option>
              </select>
            </div>

            <div className="chips" role="group" aria-label="Filter by category">
              {['All', ...CATEGORIES].map((name) => (
                <button
                  key={name}
                  type="button"
                  className={`chip${category === name ? ' is-active' : ''}`}
                  aria-pressed={category === name}
                  onClick={() => setParam('category', name, 'All')}
                >
                  {name}
                </button>
              ))}
            </div>
          </div>

          {loading && <Spinner />}

          {error && (
            <StateMessage title="We could not load the artworks" text={error}>
              <button type="button" className="btn btn-primary" onClick={reload}>
                Try again
              </button>
            </StateMessage>
          )}

          {data && data.length === 0 && (
            <StateMessage
              title={filtered ? 'Nothing matches your search' : 'No public artworks yet'}
              text={
                filtered
                  ? 'Try a different spelling, another category, or clear the filters to see everything.'
                  : 'Be the first to share a piece with the community.'
              }
            >
              {filtered && (
                <button type="button" className="btn btn-primary" onClick={() => setParams({})}>
                  Clear filters
                </button>
              )}
            </StateMessage>
          )}

          {data && data.length > 0 && (
            <>
              <p className="results-note" aria-live="polite">
                Showing {data.length} {data.length === 1 ? 'artwork' : 'artworks'}
                {category !== 'All' && ` in ${category}`}
                {search && ` matching “${search}”`}
              </p>
              <div className="grid-art">
                {data.map((art) => (
                  <ArtCard key={art._id} art={art} />
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}
