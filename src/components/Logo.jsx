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
      <path d="M10 12.5h5.3l4.7 12.2 4.7-12.2H30L22.7 30h-5.4L10 12.5Z" fill="var(--logo-cutout, #d8f26a)" />
      <circle cx="30" cy="10.5" r="2.6" fill="var(--logo-dot, #e9a178)" />
    </svg>
  );
}

export function Logo({ asLink = true, light = false }) {
  const content = (
    <>
      <LogoMark size={34} className="logo-mark" />
      <span className="logo-word">veyra</span>
    </>
  );

  if (!asLink) return <span className={`logo ${light ? 'logo-light' : ''}`}>{content}</span>;

  return (
    <Link to="/" className={`logo ${light ? 'logo-light' : ''}`} aria-label="Veyra home">
      {content}
    </Link>
  );
}
