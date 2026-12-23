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
 * Écusson scout brodé « Routard 2026 » aux couleurs Vert Olive (#4A5D23),
 * Bleu Marine (#14274E) et Blanc, attribué à tous les animateurs et CDC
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
        {/* Bordure extérieure brodée Navy Blue sur fond Vert Olive */}
        <circle cx="60" cy="60" r="57" fill="#4A5D23" stroke="#14274E" strokeWidth="4.5" />
        {/* Coutures pointillées style écusson cousu */}
        <circle
          cx="60"
          cy="60"
          r="50"
          stroke="rgba(255,255,255,0.72)"
          strokeWidth="1.6"
          strokeDasharray="3.5 3"
        />

        {/* Couronne haute : EEIF · CN ECO */}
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

        {/* Montagne scout olive clair + soleil blanc/navy */}
        <path
          d="M36 66L52 40L64 56L72 45L84 66H36Z"
          fill="#2D3E16"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <circle cx="77" cy="37" r="6" fill="#14274E" stroke="#FFFFFF" strokeWidth="1.6" />
        <path d="M52 40L47.5 48L52 46.5L56.5 48L52 40Z" fill="#FFFFFF" />

        {/* Ruban central ROUTARD en Bleu Marine */}
        <rect
          x="14"
          y="63"
          width="92"
          height="22"
          rx="11"
          fill="#14274E"
          stroke="#FFFFFF"
          strokeWidth="2"
        />
        <text
          x="60"
          y="77.5"
          textAnchor="middle"
          fill="#FFFFFF"
          fontFamily="Poppins, sans-serif"
          fontSize="11.5"
          fontWeight="800"
          letterSpacing="0.8"
        >
          ROUTARD {year}
        </text>

        {/* Mention basse : code du camp ou LABEL ÉCO QG */}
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
