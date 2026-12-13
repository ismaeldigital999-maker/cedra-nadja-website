export function StudioLogo({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const sizeClass =
    size === 'lg'
      ? 'text-4xl sm:text-5xl'
      : size === 'sm'
      ? 'text-2xl'
      : 'text-2xl sm:text-3xl';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none">
      <span
        className={`font-brand-script text-[#F7F2EA] tracking-wide drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)] ${sizeClass}`}
      >
        Cedra Nadja
      </span>
    </span>
  );
}
