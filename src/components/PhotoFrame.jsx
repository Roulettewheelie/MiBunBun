import { useEffect, useState } from 'react';

export default function PhotoFrame({
  src,
  alt,
  aspect = '4 / 5',
  style,
  imgStyle,
  className = '',
  fallbackNote,
  loading = 'lazy',
}) {
  const [broken, setBroken] = useState(false);
  const fileName = src ? src.split('/').pop() : 'photo';

  // If the component is reused with a different image, give the new one a chance.
  useEffect(() => {
    setBroken(false);
  }, [src]);

  return (
    <div
      className={className}
      style={{
        width: '100%',
        aspectRatio: aspect,
        overflow: 'hidden',
        background: '#2A1822',
        borderRadius: 2,
        border: '1px solid rgba(244,184,210,0.18)',
        position: 'relative',
        ...style,
      }}
    >
      {broken || !src ? (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexDirection: 'column',
            gap: 10,
            background: 'linear-gradient(180deg, rgba(44, 27, 37, 0.92) 0%, #24131D 100%)',
            color: '#E3C2D3',
            padding: 20,
            textAlign: 'center',
          }}
          aria-label={alt}
          role="img"
        >
          <span aria-hidden="true" style={{ fontSize: 22, color: '#E8C6D8' }}>♡</span>
          <span className="hand" style={{ fontSize: 22, lineHeight: 1.3 }}>
            {fallbackNote || 'a photo belongs here'}
          </span>
          <span className="mono" style={{ fontSize: 9, letterSpacing: '0.08em', opacity: 0.85, wordBreak: 'break-word', maxWidth: 220 }}>
            add {fileName} to public/assets/images
          </span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading={loading}
          onError={() => setBroken(true)}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block',
            filter: 'saturate(0.92) contrast(0.98) brightness(1.02)',
            ...imgStyle,
          }}
        />
      )}
    </div>
  );
}
