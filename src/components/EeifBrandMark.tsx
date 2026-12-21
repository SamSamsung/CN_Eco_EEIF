import { APP_CONFIG } from '../config'

interface EeifBrandMarkProps {
  compact?: boolean
}

/**
 * Emblème circulaire inspiré de la charte visuelle de eeif.org
 * (bleu royal #002798, orange #ff7f00, symbolique scoute & écologique).
 */
export function EeifBrandMark({ compact = false }: EeifBrandMarkProps) {
  return (
    <div className="flex items-center gap-3 select-none">
      <div
        className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-white/85 bg-[#002798] shadow-xs"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 48 48"
          className="h-9 w-9"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Couronne subtile */}
          <circle
            cx="24"
            cy="24"
            r="21"
            stroke="rgba(255,255,255,0.28)"
            strokeWidth="1.2"
            strokeDasharray="2.5 2.5"
          />
          {/* Tables / blason central blanc inspiré du sceau EEIF */}
          <path
            d="M16 15.5C16 13.6 17.6 12 19.5 12H23V31H16V15.5Z"
            fill="#FFFFFF"
          />
          <path
            d="M25 12H28.5C30.4 12 32 13.6 32 15.5V31H25V12Z"
            fill="#FFFFFF"
          />
          {/* Accents orange EEIF (flammes / feuilles de promesse) */}
          <path
            d="M11.5 26.5C11.5 22 13.5 18.8 15.5 17.5C15.1 21 15.6 24.4 16.5 28.5C13.6 29.2 11.5 28.4 11.5 26.5Z"
            fill="#FF7F00"
          />
          <path
            d="M36.5 26.5C36.5 22 34.5 18.8 32.5 17.5C32.9 21 32.4 24.4 31.5 28.5C34.4 29.2 36.5 28.4 36.5 26.5Z"
            fill="#FF7F00"
          />
          {/* Feuille éco au pied du blason */}
          <path
            d="M18.5 34.5C21.5 32.2 26.5 32.2 29.5 34.5C26.5 37.2 21.5 37.2 18.5 34.5Z"
            fill="#FF7F00"
          />
        </svg>
      </div>
      {!compact && (
        <div className="flex flex-col leading-tight">
          <div className="flex items-center gap-2">
            <span className="font-heading text-lg font-bold tracking-tight text-white">
              {APP_CONFIG.APP_NAME}
            </span>
            <span className="rounded-full bg-[#ff7f00] px-2 py-0.5 font-heading text-[10px] font-bold tracking-wider text-[#1c1f2a] uppercase">
              {APP_CONFIG.ORGANIZATION_SHORT}
            </span>
          </div>
          <span className="text-[11px] font-medium text-white/80">
            {APP_CONFIG.APP_TAGLINE}
          </span>
        </div>
      )}
    </div>
  )
}
