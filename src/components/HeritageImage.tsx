import { useState } from 'react';
import { Landmark } from 'lucide-react';

interface HeritageImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function HeritageImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle,
}: HeritageImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`bg-gradient-to-br from-[#EEF2FA] via-[#E1E9F8] to-[#D6DFEE] flex flex-col items-center justify-center p-6 text-center text-[#1D44B8] ${className}`}
        role="img"
        aria-label={alt}
      >
        <Landmark className="w-8 h-8 opacity-65 mb-2" strokeWidth={1.5} />
        {fallbackTitle && (
          <span className="font-serif text-base font-semibold tracking-wide text-[#0D1E70] line-clamp-2">
            {fallbackTitle}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
