import { Link } from 'react-router-dom';

export function LogoMark({ size = 32, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="11" fill="currentColor" />
      <path
        d="M28.8 14.5A9.4 9.4 0 1 0 29.5 23.8H20.6"
        stroke="var(--logo-cutout, #d8f26a)"
        strokeWidth="3.4"
        strokeLinecap="round"
        fill="none"
      />
      <path d="M20.6 23.8h8.9" stroke="var(--logo-cutout, #d8f26a)" strokeWidth="3.4" strokeLinecap="round" />
      <circle cx="30.2" cy="10.6" r="2.5" fill="var(--logo-dot, #e9a178)" />
    </svg>
  );
}

export function Logo({ asLink = true, light = false }) {
  const content = (
    <>
      <LogoMark size={34} className="logo-mark" />
      <span className="logo-word">globalyn</span>
    </>
  );

  if (!asLink) return <span className={`logo ${light ? 'logo-light' : ''}`}>{content}</span>;

  return (
    <Link to="/" className={`logo ${light ? 'logo-light' : ''}`} aria-label="Globalyn home">
      {content}
    </Link>
  );
}
