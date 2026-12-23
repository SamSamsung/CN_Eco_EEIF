import { COMPETITION_SEASON_YEAR } from '../services/db'

interface RoutardBadgeProps {
  year?: number
  campCode?: string
  size?: 'sm' | 'md' | 'lg'
}

const SIZE_MAP = {
  sm: 'h-12 w-12',
  md: 'h-20 w-20',
  lg: 'h-24 w-24',
} as const

/**
 * Écusson scout brodé « Routard 2026 » aux couleurs Bleu nuit (#14274E),
 * Sauge (#56705B), Sauge clair (#A9C0A6), Ocre feu (#E8A33D) et Blanc.
 */
export function RoutardBadge({
  year = COMPETITION_SEASON_YEAR,
  campCode,
  size = 'md',
}: RoutardBadgeProps) {
  return (
    <div
      className={`relative inline-flex shrink-0 select-none items-center justify-center ${SIZE_MAP[size]}`}
      title={`Écusson Routard ${year}${campCode ? ` — Camp ${campCode}` : ''}`}
    >
      <svg
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full drop-shadow-sm"
      >
        <circle cx="60" cy="60" r="57" fill="#14274E" stroke="#E8A33D" strokeWidth="4.5" />
        <circle
          cx="60"
          cy="60"
          r="50"
          stroke="#A9C0A6"
          strokeWidth="1.6"
          strokeDasharray="3.5 3"
        />
        <text
          x="60"
          y="25"
          textAnchor="middle"
          fill="#F5F6F9"
          fontFamily="Poppins, sans-serif"
          fontSize="9"
          fontWeight="700"
          letterSpacing="1.6"
        >
          EEIF · CN ECO
        </text>
        <path
          d="M34 66L51 39L63 55L72 44L86 66H34Z"
          fill="#56705B"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M51 39L46.5 47.5L51 45.8L55.5 47.5L51 39Z"
          fill="#A9C0A6"
        />
        <circle cx="78" cy="36" r="6.5" fill="#E8A33D" />
        <rect
          x="13"
          y="63"
          width="94"
          height="23"
          rx="11.5"
          fill="#E8A33D"
          stroke="#FFFFFF"
          strokeWidth="2"
        />
        <text
          x="60"
          y="78"
          textAnchor="middle"
          fill="#14274E"
          fontFamily="Poppins, sans-serif"
          fontSize="11.5"
          fontWeight="800"
          letterSpacing="0.7"
        >
          ROUTARD {year}
        </text>
        <text
          x="60"
          y="101.5"
          textAnchor="middle"
          fill="#A9C0A6"
          fontFamily="Poppins, sans-serif"
          fontSize="9.5"
          fontWeight="700"
          letterSpacing="1"
        >
          {campCode ? `CAMP ${campCode}` : 'LABEL ÉCO QG'}
        </text>
      </svg>
    </div>
  )
}
