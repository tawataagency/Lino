import { BRAND } from '../data/brand';

interface BrandLogoProps {
  tone?: 'light' | 'dark';
  compact?: boolean;
}

export function BrandLogo({ tone = 'dark', compact = false }: BrandLogoProps) {
  const isLightText = tone === 'light';

  return (
    <span className="inline-flex items-center gap-2.5 shrink-0 select-none">
      {BRAND.logoUrl ? (
        <span
          className={`inline-flex items-center justify-center rounded-xl overflow-hidden bg-[#EBE6DF] shrink-0 border border-[#d6cdc2] shadow-xs ${
            compact ? 'w-9 h-9' : 'w-11 h-11'
          }`}
        >
          <img
            src={BRAND.logoUrl}
            alt={BRAND.persianName}
            className="w-full h-full object-contain"
            referrerPolicy="no-referrer"
          />
        </span>
      ) : null}

      <span className="flex flex-col leading-none text-right">
        <span
          className={`font-extrabold tracking-tight whitespace-nowrap ${
            compact ? 'text-sm sm:text-base' : 'text-base sm:text-lg'
          } ${isLightText ? 'text-white' : 'text-[var(--brand-text)]'}`}
        >
          {BRAND.persianName}
        </span>
        {!compact && (
          <span
            dir="ltr"
            className={`text-[10px] font-semibold tracking-[0.16em] mt-1 whitespace-nowrap ${
              isLightText ? 'text-[#e5d8d3]' : 'text-[var(--brand-muted)]'
            }`}
          >
            {BRAND.latinName}
          </span>
        )}
      </span>
    </span>
  );
}
