import { getImage } from '../data/imageManifest';
import { assetUrl } from '../config/site';

/**
 * Responsive, locally hosted imagery with AVIF/WebP sources, intrinsic
 * dimensions and a tiny inline blur-up placeholder.
 */
export function SiteImage({
  id,
  alt,
  sizes = '100vw',
  className = '',
  imgClassName = '',
  loading,
  priority = false,
  objectPosition,
}) {
  const image = getImage(id);
  if (!image) return null;

  const avifSrcSet = image.widths.map((width) => `${assetUrl(`images/${id}-${width}.avif`)} ${width}w`).join(', ');
  const webpSrcSet = image.widths.map((width) => `${assetUrl(`images/${id}-${width}.webp`)} ${width}w`).join(', ');
  const fallbackWidth = image.widths[Math.min(1, image.widths.length - 1)];
  const resolvedAlt = alt ?? image.alt;

  return (
    <picture className={`site-image ${className}`.trim()}>
      <source type="image/avif" srcSet={avifSrcSet} sizes={sizes} />
      <source type="image/webp" srcSet={webpSrcSet} sizes={sizes} />
      <img
        src={assetUrl(`images/${id}-${fallbackWidth}.webp`)}
        srcSet={webpSrcSet}
        sizes={sizes}
        width={image.width}
        height={image.height}
        alt={resolvedAlt}
        className={imgClassName}
        loading={loading || (priority ? 'eager' : 'lazy')}
        decoding="async"
        fetchPriority={priority ? 'high' : 'auto'}
        style={{
          backgroundImage: `url("${image.lqip}")`,
          objectPosition: objectPosition || undefined,
        }}
      />
    </picture>
  );
}
