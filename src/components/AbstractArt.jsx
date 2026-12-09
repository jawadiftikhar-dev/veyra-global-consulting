export function AbstractArt({ variant = 1, label, className = '', compact = false }) {
  const safeVariant = ((variant - 1) % 10) + 1;
  return (
    <div
      className={`abstract-art art-${safeVariant} ${compact ? 'art-compact' : ''} ${className}`.trim()}
      role={label ? 'img' : undefined}
      aria-label={label || undefined}
      aria-hidden={label ? undefined : true}
    >
      <span className="art-grid" />
      <span className="art-orb" />
      <span className="art-ring art-ring-one" />
      <span className="art-ring art-ring-two" />
      <span className="art-line" />
      <span className="art-dot" />
      <span className="art-code">VYR / {String(safeVariant).padStart(2, '0')}</span>
      {label && <span className="art-label">{label}</span>}
    </div>
  );
}

export function Avatar({ initials, accent = 'lime', size = 'md' }) {
  return (
    <span className={`avatar avatar-${accent} avatar-${size}`} aria-hidden="true">
      <span>{initials}</span>
    </span>
  );
}
