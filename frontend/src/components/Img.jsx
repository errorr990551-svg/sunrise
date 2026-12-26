import React from 'react';
import { imageSizes } from '../data/imageSizes';

// <img> with real dimensions (no layout shift) and a small version for phones and thumbnails.
export default function Img({ src, alt, sizes = '(max-width: 768px) 92vw, 600px', eager = false, ...rest }) {
  const [width, height, hasSmall] = imageSizes[src] || [];
  const responsive = hasSmall ? { srcSet: `${src.replace('.webp', '-480.webp')} 480w, ${src} ${width}w`, sizes } : {};
  return (
    <img
      {...responsive}
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      {...(eager ? { fetchpriority: 'high' } : {})}
      {...rest}
    />
  );
}
