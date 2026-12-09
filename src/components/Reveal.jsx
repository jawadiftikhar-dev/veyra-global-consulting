/**
 * Progressive scroll reveal. Browsers with scroll-driven animation support
 * animate the element as it enters the viewport; everywhere else the content
 * is simply visible. No observers or per-element state are needed.
 */
export function Reveal({ children, className = '', delay = 0, as: Tag = 'div', ...rest }) {
  return (
    <Tag
      className={`reveal ${className}`.trim()}
      style={{ '--reveal-delay': `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
