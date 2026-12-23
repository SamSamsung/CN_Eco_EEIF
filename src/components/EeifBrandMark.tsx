import { APP_CONFIG } from '../config'

interface EeifBrandMarkProps {
  compact?: boolean
}

/**
 * Logo officiel Nevet (« pousse » en hébreu) — EEIF :
 * Petite pousse naissante aux couleurs Bleu nuit (#14274E), Sauge (#56705B),
 * Sauge clair (#A9C0A6), Ocre feu (#E8A33D) et Blanc.
 */
export function EeifBrandMark({ compact = false }: EeifBrandMarkProps) {
  return (
    <div className="flex items-center gap-3 select-none">
      <div
        className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#A9C0A6]/45 bg-[#0D1B38] shadow-[0_6px_16px_-6px_rgba(0,0,0,0.45)]"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 48 48"
          className="h-9 w-9"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Halo & soleil Ocre feu */}
          <circle cx="35" cy="12" r="6" fill="#E8A33D" fillOpacity="0.2" />
          <circle cx="35" cy="12" r="2.8" fill="#E8A33D" />

          {/* Terre / graine arrondie en Ocre feu */}
          <path
            d="M11.5 37.2C16.2 33.4 31.8 33.4 36.5 37.2"
            stroke="#E8A33D"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <ellipse cx="24" cy="36.4" rx="4.4" ry="2.2" fill="#E8A33D" />

          {/* Tige centrale souple */}
          <path
            d="M24 35.2C24 29.8 24 26 24 22"
            stroke="#FFFFFF"
            strokeWidth="2.6"
            strokeLinecap="round"
          />

          {/* Jeune feuille gauche en Sauge clair */}
          <path
            d="M24 28.2C16 28.2 11 23.6 11.7 16.9C18.3 16.4 23.4 20.9 24 28.2Z"
            fill="#A9C0A6"
          />
          <path
            d="M15.6 20.5C18.5 22.3 21.3 24.8 23.4 27.5"
            stroke="#14274E"
            strokeWidth="1.35"
            strokeLinecap="round"
            strokeOpacity="0.55"
          />

          {/* Feuille principale droite en Blanc + nervure Sauge */}
          <path
            d="M24 24C24.4 15.8 30 11 36.8 11.9C36.4 19.2 31.6 24.4 24 24Z"
            fill="#FFFFFF"
          />
          <path
            d="M32.6 15.6C29.5 18.1 26.8 20.7 24.5 23.5"
            stroke="#56705B"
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
            <span className="rounded-full bg-[#E8A33D] px-2.5 py-0.5 font-heading text-[10px] font-extrabold tracking-wider text-[#14274E] uppercase">
              {APP_CONFIG.ORGANIZATION_SHORT}
            </span>
          </div>
          <span className="text-[11px] font-medium text-[#A9C0A6]">
            {APP_CONFIG.APP_TAGLINE}
          </span>
        </div>
      )}
    </div>
  )
}
