import { SiteImage } from './Media';
import { Avatar } from './AbstractArt';

export function PersonAvatar({ person, size = 'md', className = '' }) {
  if (!person) return null;
  return (
    <span className={`person-avatar person-avatar-${size} ${className}`.trim()}>
      <SiteImage
        id={`team-${person.slug}`}
        alt=""
        sizes={size === 'lg' ? '144px' : '80px'}
      />
      {!person.slug && <Avatar initials={person.initials} accent={person.accent} />}
    </span>
  );
}
