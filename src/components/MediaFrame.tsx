import { useState } from 'react';

interface MediaFrameProps {
  src: string;
  alt: string;
  fallbackTitle?: string;
  aspectClass?: string;
  className?: string;
  priority?: boolean;
}

export function MediaFrame({
  src,
  alt,
  fallbackTitle,
  aspectClass = 'aspect-[4/3]',
  className = '',
  priority = false,
}: MediaFrameProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative overflow-hidden rounded-[26px] border border-[#D6C5B1]/30 bg-gradient-to-br from-[#5B131E] via-[#4A0E17] to-[#2B060C] shadow-[0_24px_50px_-20px_rgba(10,1,3,0.85)] ${aspectClass} ${className}`}
    >
      {!failed ? (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
          <span className="font-script text-3xl text-[#F7F2EA]">{fallbackTitle ?? 'Cedra Nadja'}</span>
        </div>
      )}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2B060C]/55 via-transparent to-transparent"
      />
    </div>
  );
}
