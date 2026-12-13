import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';

function FlourishOrnament({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 22 12"
      className={`w-4 h-2.5 shrink-0 text-[#D6C5B1] transition-transform duration-300 ${
        flip ? '-scale-x-100' : ''
      }`}
      fill="none"
    >
      <path
        d="M1 6C4.5 6 6.2 2 9.5 2C11.7 2 12.8 3.8 11.7 5.2C10.9 6.2 9.4 5.7 9.8 4.4C10.2 3.3 12 3.1 14 4.8C16 6.5 18.2 6.2 21 6"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <circle cx="19.5" cy="6" r="1.1" fill="currentColor" />
    </svg>
  );
}

interface PillBaseProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'choice';
  selected?: boolean;
  showFlourish?: boolean;
  className?: string;
}

function getPillClasses(
  variant: 'primary' | 'secondary' | 'choice',
  selected: boolean,
  className = ''
) {
  const base =
    'btn-shimmer group relative inline-flex items-center justify-center gap-2.5 min-h-[44px] px-6 py-2.5 rounded-full text-sm font-medium tracking-wide whitespace-nowrap shrink-0 cursor-pointer transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6C5B1] focus-visible:ring-offset-2 focus-visible:ring-offset-[#4A0E17] active:scale-[0.98]';

  if (variant === 'primary') {
    return `${base} bg-gradient-to-br from-[#611421] via-[#4A0E17] to-[#32070E] text-[#F7F2EA] border border-[#D6C5B1] shadow-[0_10px_28px_-6px_rgba(12,1,4,0.8),inset_0_1px_1px_rgba(245,233,232,0.22)] hover:border-[#F5E9E8] hover:shadow-[0_14px_32px_-6px_rgba(214,197,177,0.28)] ${className}`;
  }

  if (variant === 'choice') {
    return selected
      ? `${base} bg-gradient-to-r from-[#6E1F2F] via-[#591523] to-[#4A0E17] text-[#F7F2EA] border border-[#F5E9E8] shadow-[0_0_0_2px_rgba(214,197,177,0.35),0_10px_24px_-8px_rgba(10,1,3,0.75)] ${className}`
      : `${base} bg-[#3A0A12]/55 text-[#F7F2EA]/90 border border-[#D6C5B1]/65 hover:border-[#D6C5B1] hover:bg-[#52121D]/70 ${className}`;
  }

  return `${base} bg-[#4A0E17]/30 backdrop-blur-sm text-[#F7F2EA] border border-[#D6C5B1]/85 hover:border-[#F5E9E8] hover:bg-[#611522]/45 ${className}`;
}

export type OrnamentalPillButtonProps = PillBaseProps &
  ButtonHTMLAttributes<HTMLButtonElement>;

export function OrnamentalPillButton({
  children,
  variant = 'primary',
  selected = false,
  showFlourish = true,
  className = '',
  type = 'button',
  ...props
}: OrnamentalPillButtonProps) {
  return (
    <button
      type={type}
      className={getPillClasses(variant, selected, className)}
      {...props}
    >
      {/* Fine inner champagne-gold double border */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-[3px] rounded-full border transition-colors duration-200 ${
          variant === 'choice' && selected
            ? 'border-[#F5E9E8]/70'
            : 'border-[#D6C5B1]/45 group-hover:border-[#D6C5B1]/80'
        }`}
      />
      {showFlourish && <FlourishOrnament />}
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
      {showFlourish && <FlourishOrnament flip />}
    </button>
  );
}

export type OrnamentalPillLinkProps = PillBaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement>;

export function OrnamentalPillLink({
  children,
  variant = 'primary',
  selected = false,
  showFlourish = true,
  className = '',
  ...props
}: OrnamentalPillLinkProps) {
  return (
    <a className={getPillClasses(variant, selected, className)} {...props}>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-[3px] rounded-full border border-[#D6C5B1]/45 group-hover:border-[#D6C5B1]/80 transition-colors duration-200"
      />
      {showFlourish && <FlourishOrnament />}
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
      {showFlourish && <FlourishOrnament flip />}
    </a>
  );
}

interface CircleBaseProps {
  children: ReactNode;
  active?: boolean;
  variant?: 'primary' | 'secondary';
  className?: string;
}

function getCircleClasses(
  variant: 'primary' | 'secondary',
  active: boolean,
  className = ''
) {
  const base =
    'btn-shimmer group relative inline-flex items-center justify-center w-11 h-11 min-w-[44px] min-h-[44px] rounded-full text-xs font-semibold tracking-wider shrink-0 cursor-pointer transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6C5B1] focus-visible:ring-offset-2 focus-visible:ring-offset-[#4A0E17] active:scale-95';

  if (active || variant === 'primary') {
    return `${base} bg-gradient-to-br from-[#611421] to-[#34080F] text-[#F7F2EA] border border-[#D6C5B1] shadow-[0_8px_20px_-6px_rgba(10,1,3,0.85)] hover:border-[#F5E9E8] ${className}`;
  }

  return `${base} bg-[#4A0E17]/35 backdrop-blur-sm text-[#F7F2EA]/90 border border-[#D6C5B1]/75 hover:border-[#D6C5B1] hover:bg-[#5E1421]/55 ${className}`;
}

export type OrnamentalCircleButtonProps = CircleBaseProps &
  ButtonHTMLAttributes<HTMLButtonElement>;

export function OrnamentalCircleButton({
  children,
  active = false,
  variant = 'secondary',
  className = '',
  type = 'button',
  ...props
}: OrnamentalCircleButtonProps) {
  return (
    <button
      type={type}
      className={getCircleClasses(variant, active, className)}
      {...props}
    >
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-[3px] rounded-full border ${
          active ? 'border-[#F5E9E8]/65' : 'border-[#D6C5B1]/35 group-hover:border-[#D6C5B1]/70'
        }`}
      />
      <span className="relative z-10 inline-flex items-center justify-center">{children}</span>
    </button>
  );
}

export type OrnamentalCircleLinkProps = CircleBaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement>;

export function OrnamentalCircleLink({
  children,
  active = false,
  variant = 'secondary',
  className = '',
  ...props
}: OrnamentalCircleLinkProps) {
  return (
    <a className={getCircleClasses(variant, active, className)} {...props}>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-[3px] rounded-full border border-[#D6C5B1]/40 group-hover:border-[#D6C5B1]/75"
      />
      <span className="relative z-10 inline-flex items-center justify-center">{children}</span>
    </a>
  );
}
