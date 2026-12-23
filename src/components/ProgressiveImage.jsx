import { useEffect, useRef, useState } from 'react';
import { ImageOff } from 'lucide-react';

/**
 * Progressive image wrapper with honest loading placeholder and error fallback (R-27).
 * Uses ref check for already-cached browser images to avoid flash on repeat views.
 */
export function ProgressiveImage({
  src,
  alt,
  width,
  height,
  loading = 'lazy',
  decoding = 'async',
  fetchPriority,
  className = '',
  wrapperClassName = '',
  'aria-hidden': ariaHidden,
  ...rest
}) {
  const imgRef = useRef(null);
  const [loadedSrc, setLoadedSrc] = useState(null);
  const [erroredSrc, setErroredSrc] = useState(null);

  const isLoaded = loadedSrc === src;
  const hasError = erroredSrc === src;

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      queueMicrotask(() => {
        setLoadedSrc(src);
      });
    }
  }, [src]);

  return (
    <div
      className={`relative w-full h-full overflow-hidden bg-[var(--surface-band)] ${wrapperClassName}`}
    >
      {/* Restrained surface placeholder while loading (no loud bouncing shimmer) */}
      {!isLoaded && !hasError && (
        <div
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center bg-[var(--surface-band)]"
        >
          <span className="font-mono text-[11px] text-[var(--ink-muted)]">
            Memuat gambar...
          </span>
        </div>
      )}

      {hasError ? (
        <div
          role="img"
          aria-label={alt || 'Gambar gagal dimuat'}
          className="absolute inset-0 flex flex-col items-center justify-center gap-1.5 p-3 text-center bg-[var(--surface-band)] text-[var(--ink-muted)]"
        >
          <ImageOff className="w-5 h-5 shrink-0" aria-hidden="true" />
          <span className="font-mono text-[11px]">Gambar tidak tersedia</span>
        </div>
      ) : (
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading={loading}
          decoding={decoding}
          fetchPriority={fetchPriority}
          aria-hidden={ariaHidden}
          onLoad={() => setLoadedSrc(src)}
          onError={() => setErroredSrc(src)}
          className={`${className} transition-opacity duration-200 ease-out ${
            isLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          {...rest}
        />
      )}
    </div>
  );
}
