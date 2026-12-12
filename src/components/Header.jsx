import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, ChevronDown, Download, Menu, Search, X } from 'lucide-react';
import { navItems } from '../data/content';
import { REPOSITORY_URL } from '../config/site';
import { Logo } from './Logo';
import { ThemeToggle } from './ThemeToggle';

const loadSearchOverlay = () => import('./SearchOverlay');

const SearchOverlay = lazy(() =>
  loadSearchOverlay().then((module) => ({ default: module.SearchOverlay })),
);

function isNavActive(item, pathname) {
  if (item.dropdown) {
    return item.dropdown.some((link) => pathname === link.path || pathname.startsWith(`${link.path}/`));
  }
  return pathname === item.path || pathname.startsWith(`${item.path}/`);
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSubmenu, setMobileSubmenu] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [announcementOpen, setAnnouncementOpen] = useState(true);
  const headerRef = useRef(null);
  const mobileCloseRef = useRef(null);
  const mobileDrawerRef = useRef(null);
  const closeMenuTimer = useRef(null);
  const progressRef = useRef(null);
  const scrollFrame = useRef(null);
  const location = useLocation();

  const clearCloseTimer = () => {
    if (closeMenuTimer.current) {
      window.clearTimeout(closeMenuTimer.current);
      closeMenuTimer.current = null;
    }
  };

  const openNavMenu = (label) => {
    clearCloseTimer();
    setOpenMenu(label);
  };

  const scheduleMenuClose = () => {
    clearCloseTimer();
    closeMenuTimer.current = window.setTimeout(() => setOpenMenu(null), 240);
  };

  useEffect(() => {
    const update = () => {
      scrollFrame.current = null;
      const y = window.scrollY;
      setScrolled((current) => {
        const next = y > 18;
        return current === next ? current : next;
      });
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${scrollable > 0 ? Math.min(y / scrollable, 1) : 0})`;
      }
    };
    const onScroll = () => {
      if (scrollFrame.current === null) scrollFrame.current = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (scrollFrame.current !== null) window.cancelAnimationFrame(scrollFrame.current);
    };
  }, []);

  useEffect(() => {
    clearCloseTimer();
    setOpenMenu(null);
    setMobileOpen(false);
    setSearchOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => () => clearCloseTimer(), []);

  useEffect(() => {
    const handleKey = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setSearchOpen(true);
      }
      if (event.key === 'Escape') {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    const handlePointer = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) setOpenMenu(null);
    };
    document.addEventListener('keydown', handleKey);
    document.addEventListener('pointerdown', handlePointer);
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.removeEventListener('pointerdown', handlePointer);
    };
  }, []);

  useEffect(() => {
    const previous = document.body.style.overflow;
    const handleMobileKey = (event) => {
      if (!mobileOpen) return;
      if (event.key === 'Escape') {
        setMobileOpen(false);
        setMobileSubmenu(null);
      }
      if (event.key === 'Tab' && mobileDrawerRef.current) {
        const focusable = mobileDrawerRef.current.querySelectorAll(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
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
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
      document.addEventListener('keydown', handleMobileKey);
      window.setTimeout(() => mobileCloseRef.current?.focus(), 50);
    } else {
      document.body.style.overflow = previous;
    }
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener('keydown', handleMobileKey);
    };
  }, [mobileOpen]);

  const closeMobile = () => {
    setMobileOpen(false);
    setMobileSubmenu(null);
  };

  return (
    <>
      {announcementOpen && (
        <div className="announcement-bar">
          <div className="container announcement-inner">
            <Link to="/resources" className="announcement-link">
              <span className="announcement-pulse" aria-hidden="true" />
              <span>New research</span>
              <span className="announcement-message">The 2026 Decision Advantage Index is here</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
            <button
              type="button"
              className="announcement-close"
              onClick={() => setAnnouncementOpen(false)}
              aria-label="Dismiss announcement"
            >
              <X size={14} />
            </button>
          </div>
        </div>
      )}
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`} ref={headerRef}>
        <span className="header-progress" ref={progressRef} aria-hidden="true" />
        <div className="container header-inner">
          <Logo />
          <nav className="desktop-nav" aria-label="Primary navigation">
            {navItems.map((item) => {
              const hasMenu = Boolean(item.mega || item.dropdown);
              const isOpen = openMenu === item.label;
              return (
                <div
                  className={`nav-item ${isOpen ? 'is-open' : ''} ${isNavActive(item, location.pathname) ? 'is-active' : ''}`}
                  key={item.label}
                  onMouseEnter={() => hasMenu && openNavMenu(item.label)}
                  onMouseLeave={() => hasMenu && scheduleMenuClose()}
                  onBlur={(event) => {
                    if (hasMenu && !event.currentTarget.contains(event.relatedTarget)) setOpenMenu(null);
                  }}
                  onKeyDown={(event) => {
                    if (event.key === 'Escape') setOpenMenu(null);
                  }}
                >
                  <Link
                    to={item.path}
                    className="nav-link"
                    aria-haspopup={hasMenu ? 'true' : undefined}
                    aria-expanded={hasMenu ? isOpen : undefined}
                    aria-current={isNavActive(item, location.pathname) ? 'page' : undefined}
                    onFocus={() => hasMenu && openNavMenu(item.label)}
                    onClick={(event) => {
                      if (!hasMenu) {
                        setOpenMenu(null);
                        return;
                      }
                      event.preventDefault();
                      openNavMenu(item.label);
                    }}
                  >
                    {item.label}
                    {hasMenu && <ChevronDown size={13} className="nav-chevron" aria-hidden="true" />}
                  </Link>

                  {item.mega && isOpen && (
                    <div className="mega-panel" role="region" aria-label={`${item.label} menu`}>
                      <div className="mega-top">
                        <p>{item.mega.intro}</p>
                        <Link to={item.path} className="text-link" onClick={() => setOpenMenu(null)}>
                          All services <ArrowUpRight size={14} />
                        </Link>
                      </div>
                      <div className="mega-content">
                        <div className="mega-columns">
                          {item.mega.columns.map((column) => (
                            <div className="mega-column" key={column.title}>
                              <p className="mega-column-title">{column.title}</p>
                              <ul>
                                {column.links.map((link) => (
                                  <li key={link.path + link.label}>
                                    <Link to={link.path} onClick={() => setOpenMenu(null)}>
                                      {link.label}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                        <Link
                          to={item.mega.feature.path}
                          className="mega-feature"
                          onClick={() => setOpenMenu(null)}
                        >
                          <span className="mega-feature-eyebrow">{item.mega.feature.eyebrow}</span>
                          <strong>{item.mega.feature.title}</strong>
                          <span>{item.mega.feature.text}</span>
                          <span className="mega-feature-cta">
                            Read the project <ArrowUpRight size={15} />
                          </span>
                        </Link>
                      </div>
                    </div>
                  )}

                  {item.dropdown && isOpen && (
                    <div className="nav-dropdown" role="region" aria-label={`${item.label} menu`}>
                      <ul>
                        {item.dropdown.map((link) => (
                          <li key={link.path + link.label}>
                            <Link to={link.path} onClick={() => setOpenMenu(null)}>
                              <span>
                                <strong>{link.label}</strong>
                                <span>{link.description}</span>
                              </span>
                              <ArrowUpRight size={16} aria-hidden="true" />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>
          <div className="header-actions">
            <button
              type="button"
              className="icon-button header-search"
              onClick={() => setSearchOpen(true)}
              onPointerEnter={loadSearchOverlay}
              onFocus={loadSearchOverlay}
              aria-label="Open search"
              title="Search (Ctrl K)"
            >
              <Search size={18} />
            </button>
            <a
              className="icon-button header-download"
              href={REPOSITORY_URL}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="Download this website from GitHub"
              title="Download this website"
            >
              <Download size={18} />
            </a>
            <ThemeToggle />
            <Link to="/contact" className="btn btn-primary btn-small header-contact">
              Start a conversation <ArrowUpRight size={15} />
            </Link>
            <button
              type="button"
              className="icon-button mobile-toggle"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
            >
              <Menu size={21} />
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div className="mobile-nav-layer">
          <button type="button" className="mobile-backdrop" aria-label="Close menu" onClick={closeMobile} />
          <div
            className="mobile-drawer"
            id="mobile-navigation"
            ref={mobileDrawerRef}
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
          >
            <div className="mobile-drawer-head">
              <Logo />
              <button
                type="button"
                className="icon-button"
                onClick={closeMobile}
                aria-label="Close menu"
                ref={mobileCloseRef}
              >
                <X size={21} />
              </button>
            </div>
            <nav className="mobile-nav" aria-label="Mobile navigation">
              {navItems.map((item) => {
                const links = item.mega
                  ? [
                      ...item.mega.columns.flatMap((column) => column.links),
                      { label: 'Featured work', path: item.mega.feature.path },
                    ]
                  : item.dropdown;
                const expanded = mobileSubmenu === item.label;
                return (
                  <div className={`mobile-nav-item ${expanded ? 'is-open' : ''}`} key={item.label}>
                    {links ? (
                      <>
                        <button
                          type="button"
                          onClick={() => setMobileSubmenu(expanded ? null : item.label)}
                          aria-expanded={expanded}
                        >
                          {item.label}
                          <ChevronDown size={17} aria-hidden="true" />
                        </button>
                        {expanded && (
                          <div className="mobile-submenu">
                            <Link to={item.path} onClick={closeMobile} className="mobile-submenu-overview">
                              All {item.label.toLowerCase()}
                            </Link>
                            {links.map((link) => (
                              <Link key={link.path + link.label} to={link.path} onClick={closeMobile}>
                                {link.label}
                              </Link>
                            ))}
                          </div>
                        )}
                      </>
                    ) : (
                      <Link to={item.path} onClick={closeMobile}>
                        {item.label}
                      </Link>
                    )}
                  </div>
                );
              })}
            </nav>
            <div className="mobile-drawer-footer">
              <div className="mobile-drawer-tools">
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={() => {
                    closeMobile();
                    setSearchOpen(true);
                  }}
                >
                  <Search size={17} /> Search
                </button>
                <ThemeToggle />
              </div>
              <a
                href={REPOSITORY_URL}
                className="btn btn-ghost"
                target="_blank"
                rel="noreferrer noopener"
              >
                <Download size={16} /> Download this website
              </a>
              <Link to="/contact" className="btn btn-primary" onClick={closeMobile}>
                Start a conversation <ArrowUpRight size={16} />
              </Link>
              <p>Islamabad · Karachi · Lahore · Peshawar</p>
            </div>
          </div>
        </div>
      )}
      {searchOpen && (
        <Suspense fallback={null}>
          <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
        </Suspense>
      )}
    </>
  );
}
