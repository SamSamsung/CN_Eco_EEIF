import { APP_CONFIG } from '../config'

interface EeifBrandMarkProps {
  compact?: boolean
}

/**
 * Logo officiel Nevet (« pousse » en hébreu) — EEIF :
 * Petite pousse naissante dans l'entre-deux DA eeif.org (Bleu #253780 & Orange #FF7F00)
 * et Vert Nevet (#2E6F46 / #7CC48A).
 */
export function EeifBrandMark({ compact = false }: EeifBrandMarkProps) {
  return (
    <div className="flex items-center gap-3 select-none">
      <div
        className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/25 bg-[#1B2A63] shadow-[0_6px_16px_-6px_rgba(0,0,0,0.35)]"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 48 48"
          className="h-9 w-9"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Halo & soleil Orange EEIF */}
          <circle cx="35" cy="12" r="6" fill="#FF7F00" fillOpacity="0.22" />
          <circle cx="35" cy="12" r="2.8" fill="#FF7F00" />

          {/* Terre / graine arrondie en Orange EEIF */}
          <path
            d="M11.5 37.2C16.2 33.4 31.8 33.4 36.5 37.2"
            stroke="#FF7F00"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <ellipse cx="24" cy="36.4" rx="4.4" ry="2.2" fill="#FF7F00" />

          {/* Tige centrale souple */}
          <path
            d="M24 35.2C24 29.8 24 26 24 22"
            stroke="#FFFFFF"
            strokeWidth="2.6"
            strokeLinecap="round"
          />

          {/* Jeune feuille gauche en Vert clair */}
          <path
            d="M24 28.2C16 28.2 11 23.6 11.7 16.9C18.3 16.4 23.4 20.9 24 28.2Z"
            fill="#7CC48A"
          />
          <path
            d="M15.6 20.5C18.5 22.3 21.3 24.8 23.4 27.5"
            stroke="#253780"
            strokeWidth="1.35"
            strokeLinecap="round"
            strokeOpacity="0.5"
          />

          {/* Feuille principale droite en Blanc + nervure Vert Nevet */}
          <path
            d="M24 24C24.4 15.8 30 11 36.8 11.9C36.4 19.2 31.6 24.4 24 24Z"
            fill="#FFFFFF"
          />
          <path
            d="M32.6 15.6C29.5 18.1 26.8 20.7 24.5 23.5"
            stroke="#2E6F46"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {!compact && (
        <div className="flex flex-col leading-tight">
          <div className="flex items-center gap-2">
            <span className="font-heading text-xl font-extrabold tracking-tight text-white">
              {APP_CONFIG.APP_NAME}
            </span>
            <span className="rounded-full bg-[#FF7F00] px-2.5 py-0.5 font-heading text-[10px] font-extrabold tracking-wider text-white uppercase">
              {APP_CONFIG.ORGANIZATION_SHORT}
            </span>
          </div>
          <span className="text-[11px] font-medium text-[#C8D4F6]">
            {APP_CONFIG.APP_TAGLINE}
          </span>
        </div>
      )}
    </div>
  )
}
