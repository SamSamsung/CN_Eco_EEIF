import { COMPETITION_SEASON_YEAR } from '../services/db'

interface NevetBadgeProps {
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
 * Écusson sobre « Nevet 2026 » reprenant le logo petite pousse
 * sur fond Bleu nuit (#14274E) avec filet Ocre feu (#E8A33D).
 */
export function NevetBadge({
  year = COMPETITION_SEASON_YEAR,
  campCode,
  size = 'md',
}: NevetBadgeProps) {
  return (
    <div
      className={`relative inline-flex shrink-0 select-none items-center justify-center ${SIZE_MAP[size]}`}
      title={`Écusson Nevet ${year}${campCode ? ` — Camp ${campCode}` : ''}`}
    >
      <svg
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full drop-shadow-sm"
      >
        {/* Médaillon Bleu nuit & liseré fin Ocre feu */}
        <circle
          cx="60"
          cy="60"
          r="57"
          fill="#14274E"
          stroke="#E8A33D"
          strokeWidth="3.5"
        />
        {/* Filet intérieur discret */}
        <circle
          cx="60"
          cy="60"
          r="51.5"
          stroke="#A9C0A6"
          strokeOpacity="0.38"
          strokeWidth="1.2"
        />

        {/* Logo petite pousse Nevet centré dans la moitié supérieure */}
        <circle cx="77" cy="29" r="8" fill="#E8A33D" fillOpacity="0.18" />
        <circle cx="77" cy="29" r="3.8" fill="#E8A33D" />

        {/* Arc terre / graine Ocre feu */}
        <path
          d="M39 61.5C46.5 56.5 73.5 56.5 81 61.5"
          stroke="#E8A33D"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <ellipse cx="60" cy="60.4" rx="5" ry="2.4" fill="#E8A33D" />

        {/* Tige */}
        <path
          d="M60 59V40"
          stroke="#FFFFFF"
          strokeWidth="3"
          strokeLinecap="round"
        />

        {/* Feuille gauche Sauge clair */}
        <path
          d="M60 49.5C48.8 49.5 41.8 43.2 42.8 34.2C52 33.6 59.2 39.8 60 49.5Z"
          fill="#A9C0A6"
        />
        <path
          d="M48.2 39.2C52.2 41.6 56 45 59.2 48.6"
          stroke="#14274E"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeOpacity="0.5"
        />

        {/* Feuille droite Blanc + nervure Sauge */}
        <path
          d="M60 43.8C60.6 32.6 68.4 26.2 77.8 27.4C77.2 37.4 70.6 44.4 60 43.8Z"
          fill="#FFFFFF"
        />
        <path
          d="M72 32.6C67.8 36 64 39.6 60.8 43.2"
          stroke="#56705B"
          strokeWidth="1.7"
          strokeLinecap="round"
        />

        {/* Typographie sobre NEVET 2026 */}
        <text
          x="60"
          y="82"
          textAnchor="middle"
          fill="#FFFFFF"
          fontFamily="Poppins, sans-serif"
          fontSize="15"
          fontWeight="700"
          letterSpacing="2.4"
        >
          NEVET
        </text>
        <text
          x="60"
          y="96.5"
          textAnchor="middle"
          fill="#E8A33D"
          fontFamily="Poppins, sans-serif"
          fontSize="10.5"
          fontWeight="600"
          letterSpacing="2.8"
        >
          {year}
        </text>
      </svg>
    </div>
  )
}
