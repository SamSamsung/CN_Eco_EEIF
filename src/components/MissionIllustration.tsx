import type { ModuleId } from '../types'

interface MissionIllustrationProps {
  missionId: string
  moduleId: ModuleId
  isCustom?: boolean
  variant?: 'card' | 'row' | 'compact'
  className?: string
}

const VARIANT_CLASSES = {
  card: 'aspect-[320/170] w-full rounded-[20px]',
  row: 'aspect-[320/170] w-full sm:w-56 rounded-[20px]',
  compact: 'aspect-[320/170] w-32 rounded-2xl',
} as const

/**
 * Croquis simples dessinés aux « feutres verts » sur papier clair (320×170) :
 * - Feutre vert forêt (#1F5E3B) pour le trait principal souple et arrondi
 * - Feutre vert feuille (#42945E) pour les détails, flèches et hachures
 * - Coup de surligneur / feutre vert tendre (#A9DFB4) en fond organique léger
 */
export function MissionIllustration({
  missionId,
  moduleId,
  isCustom = false,
  variant = 'card',
  className = '',
}: MissionIllustrationProps) {
  const Paper = '#F9FCF9' // Papier clair carnet
  const MarkerDark = '#1F5E3B' // Feutre vert foncé (trait principal)
  const MarkerMid = '#42945E' // Feutre vert feuille (détails & accents)
  const MarkerSoft = '#7CC98E' // Feutre vert clair (remplissages légers)
  const MarkerWash = '#BBE6C5' // Coup de feutre surligneur vert pâle
  const White = '#FFFFFF'

  /** Coups de feutre vert pâle en fond + ligne de sol esquissée */
  const renderMarkerPaper = (shiftY = 0) => {
    const isAlt = moduleId === 'eau' || moduleId === 'goodies_matos'
    return (
      <>
        <rect width="320" height="170" fill={Paper} />
        {/* 2 coups de feutre large vert pâle en arrière-plan */}
        <path
          d={
            isAlt
              ? `M102 ${74 + shiftY} Q160 ${62 + shiftY} 222 ${76 + shiftY}`
              : `M98 ${78 + shiftY} Q162 ${68 + shiftY} 226 ${82 + shiftY}`
          }
          stroke={MarkerWash}
          strokeWidth="26"
          strokeOpacity="0.48"
          strokeLinecap="round"
        />
        <path
          d={`M114 ${102 + shiftY} Q164 ${94 + shiftY} 214 ${104 + shiftY}`}
          stroke={MarkerWash}
          strokeWidth="22"
          strokeOpacity="0.35"
          strokeLinecap="round"
        />
        {/* Trait de sol léger au feutre */}
        <path
          d="M54 138 Q160 135 266 138"
          stroke={MarkerMid}
          strokeWidth="1.7"
          strokeOpacity="0.34"
          strokeLinecap="round"
        />
      </>
    )
  }

  const renderScene = () => {
    if (isCustom) {
      return (
        <>
          {renderMarkerPaper()}
          {/* Croquis tente sous croissant de lune & petite pousse aux feutres verts */}
          <path
            d="M108 136 L156 64 L204 136"
            stroke={MarkerDark}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M156 64 L156 136 M142 136 L156 102 L170 136"
            stroke={MarkerMid}
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M214 42 C206 44 203 54 209 61 C215 67 224 65 227 59 C220 60 214 55 214 48 C214 46 214.5 44 214 42 Z"
            fill={MarkerSoft}
            fillOpacity="0.45"
            stroke={MarkerDark}
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M106 54 V64 M101 59 H111"
            stroke={MarkerMid}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M224 136 V120 M224 127 C217 127 214 122 215 117 C220 117 223 121 224 127 Z M224 123 C225 117 229 114 234 115 C233 120 229 124 224 123 Z"
            stroke={MarkerDark}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      )
    }

    switch (missionId) {
      // =====================================================================
      // 1. MODULE BOIS
      // =====================================================================
      case 'bois-eco-visu':
        return (
          <>
            {renderMarkerPaper(-2)}
            <path
              d="M132 136 C134 104 134 76 130 56 M174 136 C172 104 172 76 176 56"
              stroke={MarkerDark}
              strokeWidth="2.6"
              strokeLinecap="round"
            />
            <path
              d="M114 58 C108 42 122 30 136 34 C142 22 164 22 170 34 C184 30 198 42 192 58 C184 66 122 66 114 58 Z"
              fill={MarkerSoft}
              fillOpacity="0.3"
              stroke={MarkerDark}
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <path
              d="M144 102 C144 90 156 85 163 88 C161 98 154 106 144 102 Z"
              fill={MarkerSoft}
              fillOpacity="0.55"
              stroke={MarkerDark}
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path
              d="M144 103 L157 92"
              stroke={MarkerDark}
              strokeWidth="1.7"
              strokeLinecap="round"
            />
            <path
              d="M142 74 V82 M162 114 V124"
              stroke={MarkerMid}
              strokeWidth="1.8"
              strokeOpacity="0.55"
              strokeLinecap="round"
            />
            <g transform="translate(202 74) rotate(26)">
              <rect
                x="0"
                y="14"
                width="8"
                height="34"
                rx="4"
                fill={White}
                stroke={MarkerDark}
                strokeWidth="2.2"
              />
              <path
                d="M0 14 C0 5 8 5 8 14 Z"
                fill={MarkerMid}
                fillOpacity="0.5"
                stroke={MarkerDark}
                strokeWidth="2"
              />
            </g>
          </>
        )

      case 'bois-methodes-construction':
        return (
          <>
            {renderMarkerPaper(4)}
            <path
              d="M68 74 H140 V90 H122 V108 H140 V124 H68 Z"
              fill={White}
              fillOpacity="0.78"
              stroke={MarkerDark}
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <path
              d="M80 86 H112 M80 112 H116"
              stroke={MarkerMid}
              strokeWidth="1.7"
              strokeOpacity="0.45"
              strokeLinecap="round"
            />
            <path
              d="M174 74 H252 V124 H174 V108 H152 V90 H174 Z"
              fill={MarkerSoft}
              fillOpacity="0.34"
              stroke={MarkerDark}
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <path
              d="M188 88 H238 M188 110 H234"
              stroke={MarkerMid}
              strokeWidth="1.7"
              strokeOpacity="0.45"
              strokeLinecap="round"
            />
            <path
              d="M148 34 H168 M158 34 V60"
              stroke={MarkerDark}
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d="M153 42 L163 45 M153 49 L163 52 M153 56 L163 59"
              stroke={MarkerMid}
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <path
              d="M158 64 V72"
              stroke={MarkerMid}
              strokeWidth="1.8"
              strokeDasharray="2.5 3.5"
              strokeLinecap="round"
            />
          </>
        )

      case 'bois-local':
        return (
          <>
            {renderMarkerPaper()}
            <path
              d="M74 134 L90 80 L106 134 M90 134 V138"
              stroke={MarkerDark}
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M98 134 L112 92 L126 134"
              stroke={MarkerMid}
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M126 132 Q162 118 196 132"
              stroke={MarkerMid}
              strokeWidth="2"
              strokeDasharray="4 6"
              strokeLinecap="round"
            />
            <path
              d="M196 134 L224 94 L252 134 M224 114 L216 134 M224 114 L232 134"
              stroke={MarkerDark}
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M160 88 C160 88 176 72 176 58 C176 49.2 168.8 42 160 42 C151.2 42 144 49.2 144 58 C144 72 160 88 160 88 Z"
              fill={White}
              fillOpacity="0.88"
              stroke={MarkerDark}
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <circle cx="160" cy="58" r="5.5" fill={MarkerMid} />
          </>
        )

      case 'bois-nique-veillee-finale':
        return (
          <>
            {renderMarkerPaper(2)}
            <circle cx="88" cy="122" r="12" fill={White} stroke={MarkerDark} strokeWidth="2.4" />
            <circle cx="114" cy="122" r="12" fill={White} stroke={MarkerDark} strokeWidth="2.4" />
            <circle cx="101" cy="100" r="12" fill={MarkerSoft} fillOpacity="0.38" stroke={MarkerDark} strokeWidth="2.4" />
            <circle cx="88" cy="122" r="4" stroke={MarkerMid} strokeWidth="1.6" />
            <circle cx="114" cy="122" r="4" stroke={MarkerMid} strokeWidth="1.6" />
            <circle cx="101" cy="100" r="4" stroke={MarkerMid} strokeWidth="1.6" />
            <path
              d="M118 78 Q158 46 194 68"
              stroke={MarkerMid}
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <path
              d="M186 58 L196 69 L182 72"
              stroke={MarkerMid}
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M192 84 L228 60 L264 84"
              stroke={MarkerDark}
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M200 82 V134 H256 V82"
              fill={White}
              fillOpacity="0.72"
              stroke={MarkerDark}
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <path
              d="M218 134 V108 H238 V134"
              stroke={MarkerMid}
              strokeWidth="2.1"
              strokeLinejoin="round"
            />
          </>
        )

      case 'bois-auto-recyclage':
        return (
          <>
            {renderMarkerPaper()}
            <rect
              x="66"
              y="94"
              width="52"
              height="22"
              rx="6"
              fill={White}
              stroke={MarkerDark}
              strokeWidth="2.4"
            />
            <circle cx="79" cy="124" r="9" fill={White} stroke={MarkerDark} strokeWidth="2.4" />
            <circle cx="105" cy="124" r="9" fill={White} stroke={MarkerDark} strokeWidth="2.4" />
            <path
              d="M138 78 Q162 58 186 78"
              stroke={MarkerDark}
              strokeWidth="2.3"
              strokeLinecap="round"
            />
            <path
              d="M179 70 L187 79 L176 82"
              stroke={MarkerDark}
              strokeWidth="2.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M186 108 Q162 128 138 108"
              stroke={MarkerMid}
              strokeWidth="2.3"
              strokeLinecap="round"
            />
            <path
              d="M145 116 L137 107 L148 104"
              stroke={MarkerMid}
              strokeWidth="2.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M228 60 V136"
              stroke={MarkerDark}
              strokeWidth="2.6"
              strokeLinecap="round"
            />
            <path
              d="M204 70 H252 L260 79 L252 88 H204 Z"
              fill={MarkerSoft}
              fillOpacity="0.4"
              stroke={MarkerDark}
              strokeWidth="2.3"
              strokeLinejoin="round"
            />
            <path
              d="M208 96 H248 V112 H208 L200 104 Z"
              fill={White}
              stroke={MarkerDark}
              strokeWidth="2.3"
              strokeLinejoin="round"
            />
          </>
        )

      // =====================================================================
      // 2. MODULE FEU / GAZ
      // =====================================================================
      case 'feu-bois-mort-ramassage':
        return (
          <>
            {renderMarkerPaper()}
            <path
              d="M160 40 C160 40 186 68 186 90 C186 106 174 116 160 116 C146 116 134 106 134 90 C134 77 142 66 147 60 C148 69 153 71 155 66 C158 56 160 40 160 40 Z"
              fill={White}
              fillOpacity="0.78"
              stroke={MarkerDark}
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <path
              d="M160 72 C160 72 172 84 172 96 C172 104 166.5 109 160 109 C153.5 109 148 104 148 96 C148 84 160 72 160 72 Z"
              fill={MarkerSoft}
              fillOpacity="0.52"
              stroke={MarkerMid}
              strokeWidth="2"
            />
            <path
              d="M118 130 L202 114 M118 114 L202 130"
              stroke={MarkerDark}
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            <path
              d="M190 120 L204 110 M130 124 L114 128"
              stroke={MarkerMid}
              strokeWidth="1.9"
              strokeLinecap="round"
            />
          </>
        )

      case 'feu-couvercles-cuisson':
        return (
          <>
            {renderMarkerPaper(2)}
            <path
              d="M112 72 H208 V112 C208 122 200 128 190 128 H130 C120 128 112 122 112 112 Z"
              fill={White}
              fillOpacity="0.82"
              stroke={MarkerDark}
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <path
              d="M112 84 H100 C96 84 96 92 100 92 H112 M208 84 H220 C224 84 224 92 220 92 H208"
              stroke={MarkerDark}
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <path
              d="M106 72 C106 62 124 58 160 58 C196 58 214 62 214 72 Z"
              fill={MarkerSoft}
              fillOpacity="0.45"
              stroke={MarkerDark}
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <path
              d="M148 58 C148 50 172 50 172 58"
              stroke={MarkerDark}
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <path
              d="M142 46 Q137 38 143 30 M178 46 Q183 38 177 30"
              stroke={MarkerMid}
              strokeWidth="2.1"
              strokeLinecap="round"
            />
            <path
              d="M140 136 C140 130 145 130 145 136 M158 136 C158 128 164 128 164 136 M176 136 C176 130 181 130 181 136"
              stroke={MarkerMid}
              strokeWidth="2.3"
              strokeLinecap="round"
            />
          </>
        )

      case 'feu-recuperation-bonbonnes-vides':
        // Croquis bac de collecte de bonbonnes vides + flèche vers filière déchèterie
        return (
          <>
            {renderMarkerPaper(2)}
            {/* Caisse de regroupement des cartouches vides */}
            <rect
              x="76"
              y="88"
              width="92"
              height="44"
              rx="10"
              fill={White}
              fillOpacity="0.88"
              stroke={MarkerDark}
              strokeWidth="2.5"
            />
            {/* 3 petites cartouches vides regroupées dedans */}
            {[88, 114, 140].map((x) => (
              <g key={x}>
                <rect
                  x={x}
                  y="66"
                  width="18"
                  height="26"
                  rx="6"
                  fill={MarkerSoft}
                  fillOpacity="0.38"
                  stroke={MarkerDark}
                  strokeWidth="2.2"
                />
                <path d={`M${x + 6} 66 V61 H${x + 12} V66`} stroke={MarkerDark} strokeWidth="2" />
              </g>
            ))}
            {/* Flèche vers filière déchèterie */}
            <path
              d="M174 88 Q196 74 214 88"
              stroke={MarkerMid}
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <path
              d="M206 80 L215 89 L204 92"
              stroke={MarkerMid}
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Benne / point de collecte agréé */}
            <path
              d="M216 94 H254 L249 132 H221 Z"
              fill={White}
              fillOpacity="0.86"
              stroke={MarkerDark}
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <circle cx="235" cy="113" r="6" stroke={MarkerMid} strokeWidth="2" />
          </>
        )

      case 'feu-bonbonnes-rechargeables':
      case 'feu-mutualisation-bouteilles':
        return (
          <>
            {renderMarkerPaper(2)}
            <rect
              x="98"
              y="64"
              width="42"
              height="68"
              rx="14"
              fill={White}
              fillOpacity="0.85"
              stroke={MarkerDark}
              strokeWidth="2.5"
            />
            <path
              d="M108 64 V54 H130 V64 M114 54 V48 H124 V54"
              stroke={MarkerDark}
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <line x1="106" y1="96" x2="132" y2="96" stroke={MarkerMid} strokeWidth="2.8" strokeLinecap="round" />
            <rect
              x="180"
              y="70"
              width="38"
              height="62"
              rx="13"
              fill={MarkerSoft}
              fillOpacity="0.34"
              stroke={MarkerDark}
              strokeWidth="2.5"
            />
            <path
              d="M189 70 V60 H209 V70 M195 60 V55 H203 V60"
              stroke={MarkerDark}
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path
              d="M134 42 Q160 28 186 42"
              stroke={MarkerMid}
              strokeWidth="2.3"
              strokeLinecap="round"
            />
            <path
              d="M178 34 L187 42 L176 45"
              stroke={MarkerMid}
              strokeWidth="2.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M184 134 Q160 144 136 134"
              stroke={MarkerMid}
              strokeWidth="2"
              strokeDasharray="3 4"
              strokeLinecap="round"
            />
          </>
        )

      case 'feu-foyers-centralises':
        return (
          <>
            {renderMarkerPaper()}
            <path
              d="M104 96 L90 136 M216 96 L230 136 M160 96 V135"
              stroke={MarkerDark}
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <rect
              x="92"
              y="88"
              width="136"
              height="10"
              rx="5"
              fill={White}
              stroke={MarkerDark}
              strokeWidth="2.4"
            />
            <path
              d="M160 44 C160 44 178 62 178 75 C178 83 170 88 160 88 C150 88 142 83 142 75 C142 62 160 44 160 44 Z"
              fill={MarkerSoft}
              fillOpacity="0.48"
              stroke={MarkerDark}
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <path
              d="M126 136 L122 126 M130 136 L133 128 M188 136 L185 127 M192 136 L196 128"
              stroke={MarkerMid}
              strokeWidth="2"
              strokeLinecap="round"
            />
          </>
        )

      case 'feu-allumage-naturel':
        return (
          <>
            {renderMarkerPaper()}
            <path
              d="M150 42 C126 58 120 84 128 112 C133 126 142 132 150 132 C158 132 167 126 172 112 C180 84 174 58 150 42 Z"
              fill={White}
              fillOpacity="0.8"
              stroke={MarkerDark}
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <path
              d="M132 72 Q150 84 168 72 M127 92 Q150 106 173 92 M132 112 Q150 122 168 112"
              stroke={MarkerDark}
              strokeWidth="1.9"
              strokeLinecap="round"
            />
            <path
              d="M138 58 L162 118 M162 58 L138 118"
              stroke={MarkerMid}
              strokeWidth="1.7"
              strokeOpacity="0.65"
              strokeLinecap="round"
            />
            <path
              d="M204 56 V70 M197 63 H211"
              stroke={MarkerMid}
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <circle cx="218" cy="46" r="3" fill={MarkerMid} />
            <circle cx="192" cy="84" r="2.5" fill={MarkerSoft} />
          </>
        )

      // =====================================================================
      // 3. MODULE EAU
      // =====================================================================
      case 'eau-savons-biodegradables':
        return (
          <>
            {renderMarkerPaper(4)}
            <rect
              x="108"
              y="84"
              width="104"
              height="44"
              rx="18"
              fill={White}
              fillOpacity="0.88"
              stroke={MarkerDark}
              strokeWidth="2.5"
            />
            <path
              d="M148 110 C148 98 160 94 170 97 C168 108 159 115 148 110 Z"
              fill={MarkerSoft}
              fillOpacity="0.55"
              stroke={MarkerDark}
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path d="M148 111 L162 101" stroke={MarkerDark} strokeWidth="1.6" strokeLinecap="round" />
            <circle cx="206" cy="56" r="14" fill={White} fillOpacity="0.68" stroke={MarkerDark} strokeWidth="2.2" />
            <path d="M201 50 A8 8 0 0 1 209 48" stroke={MarkerMid} strokeWidth="2" strokeLinecap="round" />
            <circle cx="176" cy="44" r="7.5" stroke={MarkerMid} strokeWidth="2" />
            <circle cx="106" cy="64" r="9" stroke={MarkerDark} strokeWidth="1.9" strokeOpacity="0.7" />
          </>
        )

      case 'eau-vaisselle-trois-bacs':
        return (
          <>
            {renderMarkerPaper(4)}
            {[
              { x: 64, label: '1', fill: MarkerSoft, op: 0.22 },
              { x: 132, label: '2', fill: MarkerSoft, op: 0.4 },
              { x: 200, label: '3', fill: White, op: 0.85 },
            ].map((b) => (
              <g key={b.label} transform={`translate(${b.x} 76)`}>
                <path
                  d="M0 0 H56 L50 54 H6 Z"
                  fill={b.fill}
                  fillOpacity={b.op}
                  stroke={MarkerDark}
                  strokeWidth="2.4"
                  strokeLinejoin="round"
                />
                <path
                  d="M7 14 Q18 10 28 14 T49 14"
                  stroke={MarkerMid}
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
                <text
                  x="28"
                  y="39"
                  textAnchor="middle"
                  fill={MarkerDark}
                  fontFamily="Poppins, sans-serif"
                  fontSize="13"
                  fontWeight="700"
                >
                  {b.label}
                </text>
              </g>
            ))}
            <path
              d="M114 58 H138 M182 58 H206"
              stroke={MarkerMid}
              strokeWidth="2.1"
              strokeLinecap="round"
            />
            <path
              d="M133 53 L139 58 L133 63 M201 53 L207 58 L201 63"
              stroke={MarkerMid}
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </>
        )

      case 'eau-recuperation-eaux-grises':
        return (
          <>
            {renderMarkerPaper(-2)}
            <path
              d="M104 38 H216 L180 100 H140 Z"
              fill={White}
              fillOpacity="0.82"
              stroke={MarkerDark}
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <line x1="116" y1="58" x2="204" y2="58" stroke={MarkerMid} strokeWidth="2.2" strokeDasharray="5 4" strokeLinecap="round" />
            <line x1="127" y1="78" x2="193" y2="78" stroke={MarkerDark} strokeWidth="2.2" strokeDasharray="2 5" strokeLinecap="round" />
            <path
              d="M160 110 C160 110 172 124 172 132 C172 138.6 166.6 144 160 144 C153.4 144 148 138.6 148 132 C148 124 160 110 160 110 Z"
              fill={MarkerSoft}
              fillOpacity="0.48"
              stroke={MarkerDark}
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
          </>
        )

      case 'eau-douches-chrono':
        // Croquis robinet de jardin verrouillable à faible débit (levier quart de tour)
        return (
          <>
            {renderMarkerPaper()}
            {/* Corps du robinet quart de tour */}
            <path
              d="M92 78 H186 Q204 78 204 96 V108 H184 V96 Q184 94 176 94 H92 Z"
              fill={White}
              fillOpacity="0.9"
              stroke={MarkerDark}
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            {/* Filetage d'entrée */}
            <path d="M84 74 V98 M92 74 V98" stroke={MarkerDark} strokeWidth="2.4" strokeLinecap="round" />
            {/* Levier de fermeture rapide verrouillable */}
            <path d="M148 78 V62" stroke={MarkerDark} strokeWidth="2.6" strokeLinecap="round" />
            <rect
              x="140"
              y="50"
              width="66"
              height="14"
              rx="7"
              fill={MarkerSoft}
              fillOpacity="0.55"
              stroke={MarkerDark}
              strokeWidth="2.4"
            />
            {/* Goutte maîtrisée à faible débit */}
            <path
              d="M194 116 C194 116 202 126 202 131 C202 135.4 198.4 139 194 139 C189.6 139 186 135.4 186 131 C186 126 194 116 194 116 Z"
              fill={MarkerSoft}
              fillOpacity="0.48"
              stroke={MarkerDark}
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
          </>
        )

      case 'eau-gourdes-zero-bouteille':
        // Croquis jerrican + gourde + tuyau d'eau enterré sous la ligne de sol
        return (
          <>
            {renderMarkerPaper(2)}
            {/* Tuyau d'arrivée d'eau enterré sous le sol */}
            <path
              d="M66 150 H148 Q162 150 162 136 V108"
              stroke={MarkerMid}
              strokeWidth="2.4"
              strokeDasharray="6 5"
              strokeLinecap="round"
            />
            <rect
              x="82"
              y="56"
              width="66"
              height="74"
              rx="14"
              fill={White}
              fillOpacity="0.85"
              stroke={MarkerDark}
              strokeWidth="2.5"
            />
            <path d="M98 56 V46 H120 V56" stroke={MarkerDark} strokeWidth="2.3" strokeLinejoin="round" />
            <path d="M148 102 H164 V110" stroke={MarkerDark} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="164" cy="118" r="3.4" fill={MarkerMid} />
            <rect
              x="184"
              y="70"
              width="38"
              height="60"
              rx="12"
              fill={MarkerSoft}
              fillOpacity="0.38"
              stroke={MarkerDark}
              strokeWidth="2.5"
            />
            <path d="M194 70 V60 H212 V70 M198 60 C198 54 208 54 208 60" stroke={MarkerDark} strokeWidth="2.2" strokeLinecap="round" />
          </>
        )

      // =====================================================================
      // 4. MODULE ALIMENTATION
      // =====================================================================
      case 'alim-repas-vegetariens':
        return (
          <>
            {renderMarkerPaper(2)}
            <path
              d="M96 86 H224 C224 118 196 134 160 134 C124 134 96 118 96 86 Z"
              fill={White}
              fillOpacity="0.88"
              stroke={MarkerDark}
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <line x1="120" y1="102" x2="200" y2="102" stroke={MarkerMid} strokeWidth="1.7" strokeOpacity="0.35" strokeLinecap="round" />
            <path d="M160 86 V54" stroke={MarkerDark} strokeWidth="2.3" strokeLinecap="round" />
            <path
              d="M160 72 C140 72 130 60 134 46 C148 46 158 56 160 72 Z"
              fill={MarkerSoft}
              fillOpacity="0.55"
              stroke={MarkerDark}
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path
              d="M160 66 C162 50 172 40 186 42 C184 56 174 68 160 66 Z"
              fill={MarkerWash}
              fillOpacity="0.7"
              stroke={MarkerDark}
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
          </>
        )

      case 'alim-circuits-courts-saison':
        return (
          <>
            {renderMarkerPaper(2)}
            <circle cx="128" cy="76" r="15" fill={MarkerSoft} fillOpacity="0.4" stroke={MarkerDark} strokeWidth="2.3" />
            <circle cx="162" cy="72" r="17" fill={MarkerWash} fillOpacity="0.7" stroke={MarkerDark} strokeWidth="2.3" />
            <circle cx="194" cy="78" r="14" fill={White} stroke={MarkerDark} strokeWidth="2.3" />
            <rect
              x="94"
              y="84"
              width="132"
              height="48"
              rx="10"
              fill={White}
              fillOpacity="0.9"
              stroke={MarkerDark}
              strokeWidth="2.5"
            />
            <line x1="94" y1="100" x2="226" y2="100" stroke={MarkerMid} strokeWidth="1.9" />
            <line x1="94" y1="116" x2="226" y2="116" stroke={MarkerMid} strokeWidth="1.9" />
            <circle cx="242" cy="46" r="9" fill={MarkerSoft} fillOpacity="0.45" stroke={MarkerMid} strokeWidth="1.9" />
          </>
        )

      case 'alim-vrac-grand-conditionnement':
        return (
          <>
            {renderMarkerPaper(2)}
            {[
              { x: 84, y: 66, w: 42, h: 66, op: 0.26 },
              { x: 138, y: 54, w: 46, h: 78, op: 0.42 },
              { x: 196, y: 72, w: 40, h: 60, op: 0.22 },
            ].map((jar) => (
              <g key={jar.x}>
                <rect
                  x={jar.x}
                  y={jar.y}
                  width={jar.w}
                  height={jar.h}
                  rx="10"
                  fill={White}
                  fillOpacity="0.86"
                  stroke={MarkerDark}
                  strokeWidth="2.4"
                />
                <rect
                  x={jar.x + 6}
                  y={jar.y + jar.h * 0.4}
                  width={jar.w - 12}
                  height={jar.h * 0.48}
                  rx="5"
                  fill={MarkerSoft}
                  fillOpacity={jar.op}
                />
                <path
                  d={`M${jar.x + 7} ${jar.y} V${jar.y - 8} H${jar.x + jar.w - 7} V${jar.y}`}
                  stroke={MarkerDark}
                  strokeWidth="2.2"
                  strokeLinejoin="round"
                />
              </g>
            ))}
          </>
        )

      case 'alim-pesee-antigaspi':
        return (
          <>
            {renderMarkerPaper(2)}
            <path
              d="M112 56 H208 L198 68 H122 Z"
              fill={MarkerSoft}
              fillOpacity="0.38"
              stroke={MarkerDark}
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <line x1="160" y1="68" x2="160" y2="82" stroke={MarkerDark} strokeWidth="2.6" />
            <rect
              x="110"
              y="82"
              width="100"
              height="52"
              rx="16"
              fill={White}
              fillOpacity="0.9"
              stroke={MarkerDark}
              strokeWidth="2.5"
            />
            <circle cx="160" cy="108" r="18" stroke={MarkerDark} strokeWidth="2.2" />
            <path d="M160 108 L170 98" stroke={MarkerMid} strokeWidth="2.6" strokeLinecap="round" />
            <circle cx="160" cy="108" r="2.8" fill={MarkerDark} />
          </>
        )

      case 'alim-service-formats':
        // Croquis 3 bols/assiettes : Petit, Moyen et Grand format
        return (
          <>
            {renderMarkerPaper(6)}
            {/* Petit format */}
            <path
              d="M74 114 H116 C116 127 107 134 95 134 C83 134 74 127 74 114 Z"
              fill={White}
              fillOpacity="0.9"
              stroke={MarkerDark}
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <text x="95" y="106" textAnchor="middle" fill={MarkerMid} fontFamily="Poppins, sans-serif" fontSize="11" fontWeight="700">
              P
            </text>
            {/* Moyen format */}
            <path
              d="M128 104 H184 C184 124 172 134 156 134 C140 134 128 124 128 104 Z"
              fill={MarkerSoft}
              fillOpacity="0.34"
              stroke={MarkerDark}
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <text x="156" y="95" textAnchor="middle" fill={MarkerDark} fontFamily="Poppins, sans-serif" fontSize="12" fontWeight="700">
              M
            </text>
            {/* Grand format */}
            <path
              d="M194 92 H260 C260 119 245 134 227 134 C209 134 194 119 194 92 Z"
              fill={MarkerSoft}
              fillOpacity="0.52"
              stroke={MarkerDark}
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <text x="227" y="83" textAnchor="middle" fill={MarkerDark} fontFamily="Poppins, sans-serif" fontSize="13" fontWeight="700">
              G
            </text>
          </>
        )

      case 'alim-adapter-commandes':
        // Croquis carnet de commande ajusté selon les assiettes mangées
        return (
          <>
            {renderMarkerPaper(2)}
            {/* Feuille de commande intendance */}
            <rect
              x="88"
              y="44"
              width="76"
              height="88"
              rx="12"
              fill={White}
              fillOpacity="0.9"
              stroke={MarkerDark}
              strokeWidth="2.5"
            />
            {[68, 88, 108].map((y, idx) => (
              <g key={y}>
                <line x1="102" y1={y} x2="148" y2={y} stroke={MarkerMid} strokeWidth="2" strokeLinecap="round" />
                <circle
                  cx={idx === 1 ? 116 : idx === 2 ? 136 : 126}
                  cy={y}
                  r="4.5"
                  fill={MarkerSoft}
                  stroke={MarkerDark}
                  strokeWidth="2"
                />
              </g>
            ))}
            {/* Assiette avec flèche d'ajustement */}
            <circle cx="216" cy="96" r="28" fill={White} fillOpacity="0.88" stroke={MarkerDark} strokeWidth="2.4" />
            <circle cx="216" cy="96" r="18" stroke={MarkerMid} strokeWidth="1.6" strokeDasharray="3 4" />
            <path d="M172 70 Q192 54 210 64" stroke={MarkerMid} strokeWidth="2.2" strokeLinecap="round" />
            <path d="M202 56 L211 65 L200 68" stroke={MarkerMid} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </>
        )

      // =====================================================================
      // 5. MODULE GOODIES / MATOS
      // =====================================================================
      case 'matos-inventaire-reemploi':
        return (
          <>
            {renderMarkerPaper()}
            <rect
              x="86"
              y="46"
              width="74"
              height="88"
              rx="12"
              fill={White}
              fillOpacity="0.9"
              stroke={MarkerDark}
              strokeWidth="2.5"
            />
            <rect
              x="108"
              y="38"
              width="30"
              height="14"
              rx="5"
              fill={MarkerSoft}
              fillOpacity="0.45"
              stroke={MarkerDark}
              strokeWidth="2.2"
            />
            {[72, 94, 114].map((y) => (
              <g key={y}>
                <path
                  d={`M100 ${y} L104 ${y + 4} L111 ${y - 4}`}
                  stroke={MarkerMid}
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <line
                  x1="120"
                  y1={y}
                  x2="146"
                  y2={y}
                  stroke={MarkerDark}
                  strokeWidth="2"
                  strokeOpacity="0.55"
                  strokeLinecap="round"
                />
              </g>
            ))}
            <rect
              x="178"
              y="84"
              width="62"
              height="50"
              rx="10"
              fill={MarkerSoft}
              fillOpacity="0.3"
              stroke={MarkerDark}
              strokeWidth="2.5"
            />
            <line x1="178" y1="100" x2="240" y2="100" stroke={MarkerMid} strokeWidth="2" />
            <line x1="202" y1="92" x2="216" y2="92" stroke={MarkerDark} strokeWidth="2.4" strokeLinecap="round" />
          </>
        )

      case 'matos-goodies-utiles-zero-gadget':
        return (
          <>
            {renderMarkerPaper()}
            <circle cx="160" cy="86" r="44" fill={White} fillOpacity="0.86" stroke={MarkerDark} strokeWidth="2.5" />
            <circle cx="160" cy="86" r="35" stroke={MarkerMid} strokeWidth="1.5" strokeOpacity="0.4" strokeDasharray="3 4" />
            <path
              d="M160 52 L169 86 L160 120 L151 86 Z"
              fill={White}
              stroke={MarkerDark}
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path
              d="M160 52 L169 86 H151 Z"
              fill={MarkerSoft}
              fillOpacity="0.58"
              stroke={MarkerDark}
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <circle cx="160" cy="86" r="3.8" fill={MarkerDark} />
          </>
        )

      case 'matos-seconde-main-deguisements':
        return (
          <>
            {renderMarkerPaper(2)}
            <path
              d="M160 44 C160 36 167 32 172 35 C176 37 175 43 169 46 L160 52"
              stroke={MarkerDark}
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <path
              d="M160 52 L106 80 Q102 83 106 86 H214 Q218 83 214 80 Z"
              fill={White}
              stroke={MarkerDark}
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <path
              d="M120 86 V132 H200 V86"
              fill={White}
              fillOpacity="0.82"
              stroke={MarkerDark}
              strokeWidth="2.4"
              strokeLinejoin="round"
            />
            <rect
              x="136"
              y="100"
              width="22"
              height="18"
              rx="4"
              fill={MarkerSoft}
              fillOpacity="0.45"
              stroke={MarkerDark}
              strokeWidth="1.9"
              strokeDasharray="3 2"
            />
            <rect
              x="166"
              y="104"
              width="18"
              height="16"
              rx="4"
              fill={MarkerWash}
              fillOpacity="0.7"
              stroke={MarkerMid}
              strokeWidth="1.9"
            />
          </>
        )

      case 'matos-atelier-reparation':
        return (
          <>
            {renderMarkerPaper(2)}
            <path
              d="M94 134 L160 48 L226 134 Z"
              fill={White}
              fillOpacity="0.85"
              stroke={MarkerDark}
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <path
              d="M160 92 L144 134 M160 92 L176 134"
              stroke={MarkerMid}
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <rect
              x="126"
              y="88"
              width="20"
              height="16"
              rx="4"
              fill={MarkerSoft}
              fillOpacity="0.52"
              stroke={MarkerDark}
              strokeWidth="2"
              strokeDasharray="3 2"
            />
            <path
              d="M126 96 Q104 88 92 100 Q80 110 70 100"
              stroke={MarkerMid}
              strokeWidth="2"
              strokeDasharray="3 3.5"
              strokeLinecap="round"
            />
          </>
        )

      case 'matos-vaisselle-durable':
        return (
          <>
            {renderMarkerPaper(4)}
            <path
              d="M92 72 H152 V116 C152 126 144 132 134 132 H110 C100 132 92 126 92 116 Z"
              fill={White}
              fillOpacity="0.88"
              stroke={MarkerDark}
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <path
              d="M152 84 H164 C172 84 176 90 176 98 C176 106 172 112 164 112 H152"
              stroke={MarkerDark}
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <circle cx="122" cy="102" r="9" fill={MarkerSoft} fillOpacity="0.5" />
            <rect
              x="188"
              y="92"
              width="58"
              height="40"
              rx="10"
              fill={MarkerSoft}
              fillOpacity="0.34"
              stroke={MarkerDark}
              strokeWidth="2.5"
            />
            <path
              d="M184 92 H250 C250 84 244 82 238 82 H196 C190 82 184 84 184 92 Z"
              fill={White}
              stroke={MarkerDark}
              strokeWidth="2.3"
              strokeLinejoin="round"
            />
          </>
        )

      case 'matos-textile-eco-serigraphie':
        // Croquis t-shirt vierge éco-responsable + motif sérigraphié / couturé (petite pousse)
        return (
          <>
            {renderMarkerPaper()}
            <path
              d="M126 52 L100 66 L112 88 L126 80 V132 H194 V80 L208 88 L220 66 L194 52 L178 46 C174 56 146 56 142 46 Z"
              fill={White}
              fillOpacity="0.9"
              stroke={MarkerDark}
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            {/* Petite pousse sérigraphiée / brodée sur la poitrine */}
            <path d="M160 108 V84" stroke={MarkerDark} strokeWidth="2.2" strokeLinecap="round" />
            <path
              d="M160 96 C148 96 143 89 145 81 C153 81 159 87 160 96 Z"
              fill={MarkerSoft}
              fillOpacity="0.6"
              stroke={MarkerDark}
              strokeWidth="1.9"
              strokeLinejoin="round"
            />
            <path
              d="M160 91 C161 81 168 75 176 77 C175 86 168 92 160 91 Z"
              fill={MarkerWash}
              fillOpacity="0.8"
              stroke={MarkerDark}
              strokeWidth="1.9"
              strokeLinejoin="round"
            />
            {/* Points de couture discrets en bas du t-shirt */}
            <line
              x1="134"
              y1="124"
              x2="186"
              y2="124"
              stroke={MarkerMid}
              strokeWidth="1.8"
              strokeDasharray="4 4"
              strokeLinecap="round"
            />
          </>
        )

      // =====================================================================
      // 6. MODULE DÉCHETS
      // =====================================================================
      case 'dechets-point-tri-pedagogique':
        return (
          <>
            {renderMarkerPaper(2)}
            <path
              d="M72 62 L160 38 L248 62"
              stroke={MarkerDark}
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {[
              { x: 92, op: 0.25 },
              { x: 142, op: 0.45 },
              { x: 192, op: 0.16 },
            ].map((bin) => (
              <g key={bin.x} transform={`translate(${bin.x} 74)`}>
                <path
                  d="M-3 0 H39"
                  stroke={MarkerDark}
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />
                <rect
                  x="0"
                  y="6"
                  width="36"
                  height="52"
                  rx="8"
                  fill={MarkerSoft}
                  fillOpacity={bin.op}
                  stroke={MarkerDark}
                  strokeWidth="2.3"
                />
                <circle cx="18" cy="32" r="6" stroke={MarkerMid} strokeWidth="1.9" />
              </g>
            ))}
          </>
        )

      case 'dechets-compost-camp':
        return (
          <>
            {renderMarkerPaper(2)}
            <rect
              x="108"
              y="78"
              width="104"
              height="56"
              rx="10"
              fill={White}
              fillOpacity="0.88"
              stroke={MarkerDark}
              strokeWidth="2.5"
            />
            <line x1="108" y1="96" x2="212" y2="96" stroke={MarkerMid} strokeWidth="2" />
            <line x1="108" y1="114" x2="212" y2="114" stroke={MarkerMid} strokeWidth="2" />
            <path d="M160 78 V46" stroke={MarkerDark} strokeWidth="2.5" strokeLinecap="round" />
            <path
              d="M160 64 C140 64 132 52 136 40 C148 40 158 50 160 64 Z"
              fill={MarkerSoft}
              fillOpacity="0.58"
              stroke={MarkerDark}
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path
              d="M160 58 C162 44 172 36 184 38 C182 50 172 60 160 58 Z"
              fill={MarkerWash}
              fillOpacity="0.72"
              stroke={MarkerDark}
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
          </>
        )

      case 'dechets-objectif-sacs-reduits':
        return (
          <>
            {renderMarkerPaper(2)}
            <rect x="96" y="64" width="28" height="68" rx="7" fill={White} stroke={MarkerDark} strokeWidth="2.4" />
            <rect x="146" y="84" width="28" height="48" rx="7" fill={MarkerWash} fillOpacity="0.6" stroke={MarkerDark} strokeWidth="2.4" />
            <rect x="196" y="104" width="28" height="28" rx="7" fill={MarkerSoft} fillOpacity="0.55" stroke={MarkerDark} strokeWidth="2.4" />
            <path d="M104 48 Q156 58 214 86" stroke={MarkerMid} strokeWidth="2.4" strokeLinecap="round" />
            <path d="M204 78 L216 87 L203 90" stroke={MarkerMid} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          </>
        )

      case 'dechets-dechetterie-clean-walk':
        return (
          <>
            {renderMarkerPaper(6)}
            <path
              d="M62 126 Q118 104 174 122 T258 118"
              stroke={MarkerDark}
              strokeWidth="2.3"
              strokeLinecap="round"
            />
            <path
              d="M160 44 L165 60 L181 65 L165 70 L160 86 L155 70 L139 65 L155 60 Z"
              fill={MarkerSoft}
              fillOpacity="0.5"
              stroke={MarkerDark}
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path d="M114 64 V78 M107 71 H121" stroke={MarkerMid} strokeWidth="2.3" strokeLinecap="round" />
            <path d="M206 58 V70 M200 64 H212" stroke={MarkerDark} strokeWidth="2.2" strokeLinecap="round" />
          </>
        )

      case 'dechets-piles-rechargeables':
        return (
          <>
            {renderMarkerPaper()}
            <rect
              x="130"
              y="50"
              width="60"
              height="82"
              rx="12"
              fill={White}
              fillOpacity="0.88"
              stroke={MarkerDark}
              strokeWidth="2.5"
            />
            <path d="M148 50 V42 H172 V50" stroke={MarkerDark} strokeWidth="2.4" strokeLinejoin="round" />
            <path
              d="M164 66 L149 93 H160 L156 116 L171 88 H160 Z"
              fill={MarkerSoft}
              fillOpacity="0.58"
              stroke={MarkerDark}
              strokeWidth="2.1"
              strokeLinejoin="round"
            />
            <path d="M114 68 A48 48 0 0 0 114 114" stroke={MarkerMid} strokeWidth="2.2" strokeLinecap="round" />
            <path d="M206 114 A48 48 0 0 0 206 68" stroke={MarkerMid} strokeWidth="2.2" strokeLinecap="round" />
          </>
        )

      default:
        return (
          <>
            {renderMarkerPaper()}
            <circle cx="160" cy="86" r="32" fill={White} stroke={MarkerDark} strokeWidth="2.4" />
            <circle cx="160" cy="86" r="10" fill={MarkerSoft} fillOpacity="0.55" />
          </>
        )
    }
  }

  return (
    <div
      className={`relative shrink-0 overflow-hidden border border-[#2E6F46]/14 ${VARIANT_CLASSES[variant]} ${className}`}
      style={{ backgroundColor: Paper }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 320 170"
        preserveAspectRatio="xMidYMid meet"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="block h-full w-full"
      >
        {renderScene()}
      </svg>
    </div>
  )
}
