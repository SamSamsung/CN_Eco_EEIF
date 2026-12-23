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
 * Écusson scout brodé « Nevet 2026 » reprenant le logo petite pousse
 * aux couleurs Bleu nuit (#14274E), Sauge (#56705B), Sauge clair (#A9C0A6),
 * Ocre feu (#E8A33D) et Blanc.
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
        {/* Disque principal Bleu nuit & bourdon brodé Ocre feu */}
        <circle
          cx="60"
          cy="60"
          r="57"
          fill="#14274E"
          stroke="#E8A33D"
          strokeWidth="4.5"
        />
        {/* Surpiqûre intérieure Sauge clair */}
        <circle
          cx="60"
          cy="60"
          r="50.5"
          stroke="#A9C0A6"
          strokeWidth="1.5"
          strokeDasharray="3.5 3"
        />

        {/* Mention haute EEIF */}
        <text
          x="60"
          y="23"
          textAnchor="middle"
          fill="#A9C0A6"
          fontFamily="Poppins, sans-serif"
          fontSize="8.2"
          fontWeight="700"
          letterSpacing="1.6"
        >
          EEIF · LABEL ÉCO
        </text>

        {/* Logo petite pousse Nevet au centre */}
        {/* Soleil & halo Ocre feu */}
        <circle cx="77" cy="34" r="8.5" fill="#E8A33D" fillOpacity="0.2" />
        <circle cx="77" cy="34" r="4.2" fill="#E8A33D" />

        {/* Arc de terre / graine Ocre feu */}
        <path
          d="M40 61.5C47 56.5 73 56.5 80 61.5"
          stroke="#E8A33D"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <ellipse cx="60" cy="60.4" rx="5.5" ry="2.6" fill="#E8A33D" />

        {/* Tige blanche */}
        <path
          d="M60 59V42.5"
          stroke="#FFFFFF"
          strokeWidth="3.2"
          strokeLinecap="round"
        />

        {/* Feuille gauche Sauge clair */}
        <path
          d="M60 50.5C49 50.5 42.2 44.2 43.2 35.4C52.2 34.8 59.2 40.8 60 50.5Z"
          fill="#A9C0A6"
        />
        <path
          d="M48.5 40.2C52.5 42.6 56.2 46 59.2 49.6"
          stroke="#14274E"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeOpacity="0.55"
        />

        {/* Feuille droite Blanc + nervure Sauge */}
        <path
          d="M60 45.2C60.6 34.2 68.2 28 77.4 29.2C76.8 39 70.4 45.8 60 45.2Z"
          fill="#FFFFFF"
        />
        <path
          d="M71.8 34.2C67.6 37.6 63.8 41 60.8 44.6"
          stroke="#56705B"
          strokeWidth="1.8"
          strokeLinecap="round"
        />

        {/* Bandeau central NEVET 2026 */}
        <rect
          x="13"
          y="66"
          width="94"
          height="23"
          rx="11.5"
          fill="#E8A33D"
          stroke="#FFFFFF"
          strokeWidth="2"
        />
        <text
          x="60"
          y="81.5"
          textAnchor="middle"
          fill="#14274E"
          fontFamily="Poppins, sans-serif"
          fontSize="12.5"
          fontWeight="800"
          letterSpacing="1"
        >
          NEVET {year}
        </text>

        {/* Mention basse Camp */}
        <text
          x="60"
          y="102.5"
          textAnchor="middle"
          fill="#F5F6F9"
          fontFamily="Poppins, sans-serif"
          fontSize="9"
          fontWeight="700"
          letterSpacing="1.1"
        >
          {campCode ? `CAMP ${campCode}` : 'ÉCO-CAMP'}
        </text>
      </svg>
    </div>
  )
}
