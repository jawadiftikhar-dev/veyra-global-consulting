export function Marquee({ items, label = 'Selected clients', className = '' }) {
  const row = [...items, ...items];
  return (
    <div className={`marquee ${className}`.trim()} aria-label={label}>
      <div className="marquee-track">
        {row.map((item, index) => (
          <div className="marquee-item" key={`${item.name}-${index}`} aria-hidden={index >= items.length}>
            <span className="marquee-mark">{item.mark}</span>
            <span>{item.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
