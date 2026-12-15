import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowUpRight, CornerDownLeft, Search, X } from 'lucide-react';
import { searchIndex } from '../data/content';
import { LogoMark } from './Logo';

const suggestions = [
  { label: 'AI governance', query: 'AI' },
  { label: 'Operating model', query: 'operating model' },
  { label: 'Healthcare', query: 'healthcare' },
  { label: 'Open roles', query: 'careers' },
  { label: 'Case studies', query: 'case study' },
];

export function SearchOverlay({ open, onClose }) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(-1);
  const inputRef = useRef(null);
  const dialogRef = useRef(null);
  const navigate = useNavigate();
  const titleId = useId();
  const listboxId = useId();

  const results = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return searchIndex.filter((item) => item.type === 'Page').slice(0, 6);
    return searchIndex
      .filter((item) => `${item.title} ${item.description} ${item.type}`.toLowerCase().includes(normalized))
      .slice(0, 8);
  }, [query]);

  useEffect(() => {
    if (!open) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 60);

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      }
      if (event.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll(
          'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.clearTimeout(focusTimer);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!open) setQuery('');
    setActiveIndex(-1);
  }, [open, query]);

  if (!open) return null;

  const goToResult = (path) => {
    onClose();
    navigate(path);
  };

  const submitAll = (event) => {
    event.preventDefault();
    if (!query.trim()) return;
    onClose();
    navigate(`/search?q=${encodeURIComponent(query.trim())}`);
  };

  const handleInputKeyDown = (event) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((current) => Math.min(current + 1, results.length - 1));
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((current) => Math.max(current - 1, 0));
    }
    if (event.key === 'Enter' && activeIndex >= 0 && results[activeIndex]) {
      event.preventDefault();
      goToResult(results[activeIndex].path);
    }
  };

  const activeOptionId = activeIndex >= 0 ? `${listboxId}-option-${activeIndex}` : undefined;

  return (
    <div
      className="search-overlay"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="search-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        ref={dialogRef}
      >
        <div className="search-dialog-bar">
          <span className="search-dialog-brand">
            <LogoMark size={22} />
            <span>Globalyn</span>
            <i aria-hidden="true" />
            <span>Index</span>
          </span>
          <span className="search-dialog-meta">Global search / 2026</span>
          <button type="button" className="search-close" onClick={onClose} aria-label="Close search">
            <X size={17} />
          </button>
        </div>

        <h2 id={titleId} className="sr-only">Search Globalyn</h2>

        <form className="search-command" onSubmit={submitAll} role="search">
          <span className="search-command-glyph" aria-hidden="true">
            <Search size={22} />
          </span>
          <div className="search-command-main">
            <label className="sr-only" htmlFor="global-search-input">Search the Globalyn website</label>
            <input
              id="global-search-input"
              ref={inputRef}
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={handleInputKeyDown}
              placeholder="What are you looking for?"
              autoComplete="off"
              role="combobox"
              aria-autocomplete="list"
              aria-expanded={results.length > 0}
              aria-controls={results.length ? listboxId : undefined}
              aria-activedescendant={activeOptionId}
            />
            <span className="search-command-underline" aria-hidden="true" />
          </div>
          {query ? (
            <button type="button" className="search-command-clear" onClick={() => setQuery('')} aria-label="Clear search">
              <X size={15} />
            </button>
          ) : (
            <span className="search-command-hint">Try a service, sector or idea</span>
          )}
          <button type="submit" className="search-command-submit" aria-label="Open full search results">
            <CornerDownLeft size={17} />
          </button>
        </form>

        <div className="search-dialog-content">
          <div className="search-results-heading">
            <span>{query ? `${results.length} matching ${results.length === 1 ? 'entry' : 'entries'}` : 'Index highlights'}</span>
            <span className="search-shortcut">↑↓ move · ↵ open · esc close</span>
          </div>

          {!query && (
            <div className="search-suggestions" aria-label="Suggested searches">
              {suggestions.map((suggestion) => (
                <button
                  type="button"
                  key={suggestion.label}
                  onClick={() => {
                    setQuery(suggestion.query);
                    inputRef.current?.focus();
                  }}
                >
                  {suggestion.label}
                  <ArrowUpRight size={12} aria-hidden="true" />
                </button>
              ))}
            </div>
          )}

          {results.length ? (
            <ul className="search-results-list" id={listboxId} role="listbox" aria-label="Search results">
              {results.map((item, index) => (
                <li
                  id={`${listboxId}-option-${index}`}
                  role="option"
                  aria-selected={activeIndex === index}
                  className={activeIndex === index ? 'is-active' : ''}
                  key={`${item.type}-${item.path}-${item.title}`}
                  onMouseEnter={() => setActiveIndex(index)}
                  onClick={() => goToResult(item.path)}
                >
                  <span className="search-result-index">{String(index + 1).padStart(2, '0')}</span>
                  <span className="search-result-copy">
                    <strong>{item.title}</strong>
                    <span>{item.description}</span>
                  </span>
                  <span className="search-result-type">{item.type}</span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </li>
              ))}
            </ul>
          ) : (
            <div className="search-empty">
              <span className="search-empty-mark" aria-hidden="true">?</span>
              <div>
                <p>No results for “{query}”.</p>
                <span>Try a service, an industry or a broader idea.</span>
              </div>
            </div>
          )}
        </div>

        <div className="search-dialog-footer">
          <span>{searchIndex.length} entries in the Globalyn index</span>
          {query && (
            <button type="button" className="search-view-all" onClick={submitAll}>
              Open full search <ArrowUpRight size={14} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
