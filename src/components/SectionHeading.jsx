import { Reveal } from './Reveal';

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  action,
  className = '',
}) {
  return (
    <Reveal className={`section-heading section-heading-${align} ${className}`.trim()}>
      <div className="section-heading-main">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2>{title}</h2>
      </div>
      {(description || action) && (
        <div className="section-heading-aside">
          {description && <p className="section-lead">{description}</p>}
          {action}
        </div>
      )}
    </Reveal>
  );
}
