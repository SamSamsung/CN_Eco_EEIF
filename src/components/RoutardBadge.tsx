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
 * Écusson scout brodé « Routard 2026 » attribué à tous les animateurs et CDC
 * d'un camp gagnant labélisé Éco par le QG EEIF.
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
        className="h-full w-full drop-shadow-xs"
      >
        {/* Bordure extérieure brodée orange EEIF */}
        <circle cx="60" cy="60" r="57" fill="#002798" stroke="#FF7F00" strokeWidth="4" />
        {/* Coutures pointillées style écusson cousu */}
        <circle
          cx="60"
          cy="60"
          r="50"
          stroke="rgba(255,255,255,0.65)"
          strokeWidth="1.6"
          strokeDasharray="3.5 3"
        />

        {/* Couronne haute : EEIF · ECO */}
        <text
          x="60"
          y="25"
          textAnchor="middle"
          fill="#FFFFFF"
          fontFamily="Poppins, sans-serif"
          fontSize="9"
          fontWeight="700"
          letterSpacing="1.6"
        >
          EEIF · CN ECO
        </text>

        {/* Montagne / sapin scout + soleil boussole */}
        <path
          d="M36 66L52 40L64 56L72 45L84 66H36Z"
          fill="#1B8A5A"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        {/* Sommet enneigé / étoile boussole orange */}
        <circle cx="77" cy="37" r="6" fill="#FF7F00" />
        <path
          d="M52 40L47.5 48L52 46.5L56.5 48L52 40Z"
          fill="#FFFFFF"
        />

        {/* Ruban central ROUTARD */}
        <rect
          x="14"
          y="63"
          width="92"
          height="22"
          rx="11"
          fill="#FF7F00"
          stroke="#FFFFFF"
          strokeWidth="2"
        />
        <text
          x="60"
          y="77.5"
          textAnchor="middle"
          fill="#1C1F2A"
          fontFamily="Poppins, sans-serif"
          fontSize="11.5"
          fontWeight="800"
          letterSpacing="0.8"
        >
          ROUTARD {year}
        </text>

        {/* Mention basse : code du camp ou ÉCO LABEL */}
        <text
          x="60"
          y="101"
          textAnchor="middle"
          fill="#FFFFFF"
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
