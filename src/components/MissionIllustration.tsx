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
 * Illustrations façon croquis simples de carnet de camp (320×170) :
 * - Fond papier doux issu de la palette Brume/Blanc
 * - Une seule touche organique aquarelle (Sauge clair ou Ocre feu)
 * - Trait fin uniforme Bleu nuit (#14274E) avec pointes de Sauge (#56705B) et Ocre feu (#E8A33D)
 */
export function MissionIllustration({
  missionId,
  moduleId,
  isCustom = false,
  variant = 'card',
  className = '',
}: MissionIllustrationProps) {
  const Ink = '#14274E' // Trait principal Bleu nuit
  const Sage = '#56705B' // Accent botanique Sauge
  const SageLight = '#A9C0A6' // Lavis Sauge clair
  const Ochre = '#E8A33D' // Touche chaleureuse Ocre feu
  const White = '#FFFFFF'

  const getPaper = () => {
    switch (moduleId) {
      case 'bois':
        return { bg: '#F6F8F5', wash: SageLight, washOpacity: 0.28 }
      case 'feu_gaz':
        return { bg: '#FBF8F2', wash: Ochre, washOpacity: 0.2 }
      case 'eau':
        return { bg: '#F5F7FB', wash: SageLight, washOpacity: 0.24 }
      case 'alimentation':
        return { bg: '#F7F9F4', wash: SageLight, washOpacity: 0.28 }
      case 'goodies_matos':
        return { bg: '#F7F8FB', wash: Ochre, washOpacity: 0.18 }
      case 'dechets':
        return { bg: '#F5F8F6', wash: SageLight, washOpacity: 0.28 }
    }
  }

  const paper = getPaper()

  /** Touche organique douce + fine ligne de sol façon carnet */
  const renderSketchBase = (washX = 160, washY = 86, washRx = 62, washRy = 42) => (
    <>
      <rect width="320" height="170" fill={paper.bg} />
      <ellipse
        cx={washX}
        cy={washY}
        rx={washRx}
        ry={washRy}
        fill={paper.wash}
        opacity={paper.washOpacity}
      />
      <path
        d="M54 138 Q160 135 266 138"
        stroke={Ink}
        strokeWidth="1.25"
        strokeOpacity="0.22"
        strokeLinecap="round"
      />
    </>
  )

  const renderScene = () => {
    if (isCustom) {
      return (
        <>
          {renderSketchBase(160, 88, 68, 42)}
          {/* Croquis tente sous croissant de lune & petite pousse */}
          <path
            d="M108 136 L156 64 L204 136"
            stroke={Ink}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M156 64 L156 136 M142 136 L156 102 L170 136"
            stroke={Ink}
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Croissant Ocre */}
          <path
            d="M214 42 C206 44 203 54 209 61 C215 67 224 65 227 59 C220 60 214 55 214 48 C214 46 214.5 44 214 42 Z"
            fill={Ochre}
            opacity="0.85"
            stroke={Ink}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          {/* Petite étoile & pousse */}
          <path
            d="M106 54 V64 M101 59 H111"
            stroke={Ochre}
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M224 136 V120 M224 127 C217 127 214 122 215 117 C220 117 223 121 224 127 Z M224 123 C225 117 229 114 234 115 C233 120 229 124 224 123 Z"
            stroke={Sage}
            strokeWidth="1.7"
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
        // Croquis tronc d'arbre, motif gravé sur l'écorce & pinceau fin
        return (
          <>
            {renderSketchBase(156, 86, 58, 44)}
            {/* Tronc épuré */}
            <path
              d="M132 136 C134 104 134 76 130 56 M174 136 C172 104 172 76 176 56"
              stroke={Ink}
              strokeWidth="2"
              strokeLinecap="round"
            />
            {/* Couronne légère en 3 courbes */}
            <path
              d="M114 58 C108 42 122 30 136 34 C142 22 164 22 170 34 C184 30 198 42 192 58 C184 66 122 66 114 58 Z"
              fill={White}
              fillOpacity="0.6"
              stroke={Ink}
              strokeWidth="1.9"
              strokeLinejoin="round"
            />
            {/* Petite feuille peinte directement sur l'écorce */}
            <path
              d="M144 102 C144 90 156 85 163 88 C161 98 154 106 144 102 Z"
              fill={Ochre}
              fillOpacity="0.4"
              stroke={Ink}
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <path
              d="M144 103 L157 92"
              stroke={Ink}
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            {/* Traits légers d'écorce */}
            <path
              d="M142 74 V80 M162 114 V124"
              stroke={Ink}
              strokeWidth="1.3"
              strokeOpacity="0.4"
              strokeLinecap="round"
            />
            {/* Pinceau fin incliné */}
            <g transform="translate(202 74) rotate(26)">
              <rect
                x="0"
                y="14"
                width="7"
                height="34"
                rx="3.5"
                fill={White}
                stroke={Ink}
                strokeWidth="1.7"
              />
              <path
                d="M0 14 C0 5 7 5 7 14 Z"
                fill={SageLight}
                stroke={Ink}
                strokeWidth="1.6"
              />
            </g>
          </>
        )

      case 'bois-methodes-construction':
        // Croquis d'assemblage tenon-mortaise + vis fine au-dessus
        return (
          <>
            {renderSketchBase(160, 92, 68, 38)}
            {/* Poutre gauche (mortaise) */}
            <path
              d="M68 74 H140 V90 H122 V108 H140 V124 H68 Z"
              fill={White}
              fillOpacity="0.7"
              stroke={Ink}
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path
              d="M80 86 H112 M80 112 H116"
              stroke={Ink}
              strokeWidth="1.2"
              strokeOpacity="0.3"
              strokeLinecap="round"
            />
            {/* Poutre droite (tenon) */}
            <path
              d="M174 74 H252 V124 H174 V108 H152 V90 H174 Z"
              fill={SageLight}
              fillOpacity="0.32"
              stroke={Ink}
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path
              d="M188 88 H238 M188 110 H234"
              stroke={Ink}
              strokeWidth="1.2"
              strokeOpacity="0.3"
              strokeLinecap="round"
            />
            {/* Vis réutilisable fine au-dessus */}
            <path
              d="M148 34 H168 M158 34 V60"
              stroke={Ink}
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M153 42 L163 45 M153 49 L163 52 M153 56 L163 59"
              stroke={Ochre}
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            {/* Repère pointillé d'emboîtement */}
            <path
              d="M158 64 V72"
              stroke={Ink}
              strokeWidth="1.4"
              strokeDasharray="2.5 3"
              strokeLinecap="round"
            />
          </>
        )

      case 'bois-local':
        // Croquis 2 sapins locaux + sentier pointillé vers petite tente + repère pin
        return (
          <>
            {renderSketchBase(160, 88, 72, 38)}
            {/* Deux sapins au trait */}
            <path
              d="M74 134 L90 80 L106 134 M90 134 V138"
              stroke={Ink}
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M98 134 L112 92 L126 134"
              stroke={Sage}
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Chemin court pointillé */}
            <path
              d="M126 132 Q162 118 196 132"
              stroke={Ink}
              strokeWidth="1.6"
              strokeDasharray="4 5"
              strokeLinecap="round"
            />
            {/* Petite tente locale */}
            <path
              d="M196 134 L224 94 L252 134 M224 114 L216 134 M224 114 L232 134"
              stroke={Ink}
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Repère proximité */}
            <path
              d="M160 88 C160 88 176 72 176 58 C176 49.2 168.8 42 160 42 C151.2 42 144 49.2 144 58 C144 72 160 88 160 88 Z"
              fill={White}
              fillOpacity="0.85"
              stroke={Ink}
              strokeWidth="1.9"
              strokeLinejoin="round"
            />
            <circle cx="160" cy="58" r="5.5" fill={Ochre} />
          </>
        )

      case 'bois-nique-veillee-finale':
        // Croquis pile de rondins + flèche courbe vers petite scierie
        return (
          <>
            {renderSketchBase(160, 90, 72, 40)}
            {/* Pile de 3 rondins propres */}
            <circle cx="88" cy="122" r="12" fill={White} stroke={Ink} strokeWidth="1.9" />
            <circle cx="114" cy="122" r="12" fill={White} stroke={Ink} strokeWidth="1.9" />
            <circle cx="101" cy="100" r="12" fill={Ochre} fillOpacity="0.3" stroke={Ink} strokeWidth="1.9" />
            <circle cx="88" cy="122" r="4" stroke={Ink} strokeWidth="1.2" strokeOpacity="0.4" />
            <circle cx="114" cy="122" r="4" stroke={Ink} strokeWidth="1.2" strokeOpacity="0.4" />
            <circle cx="101" cy="100" r="4" stroke={Ink} strokeWidth="1.2" strokeOpacity="0.4" />
            {/* Flèche souple de retour */}
            <path
              d="M118 78 Q158 46 194 68"
              stroke={Sage}
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M186 58 L196 69 L182 72"
              stroke={Sage}
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Scierie / atelier au trait */}
            <path
              d="M192 84 L228 60 L264 84"
              stroke={Ink}
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M200 82 V134 H256 V82"
              fill={White}
              fillOpacity="0.6"
              stroke={Ink}
              strokeWidth="1.9"
              strokeLinejoin="round"
            />
            <path
              d="M218 134 V108 H238 V134"
              stroke={Ink}
              strokeWidth="1.7"
              strokeLinejoin="round"
            />
          </>
        )

      case 'bois-auto-recyclage':
        // Croquis roue/char -> boucle recyclage -> panneau bois
        return (
          <>
            {renderSketchBase(160, 88, 72, 38)}
            {/* Petit char au trait */}
            <rect
              x="66"
              y="94"
              width="52"
              height="22"
              rx="5"
              fill={White}
              stroke={Ink}
              strokeWidth="1.9"
            />
            <circle cx="79" cy="124" r="9" fill={White} stroke={Ink} strokeWidth="1.9" />
            <circle cx="105" cy="124" r="9" fill={White} stroke={Ink} strokeWidth="1.9" />
            {/* Deux flèches de boucle épurées */}
            <path
              d="M138 78 Q162 58 186 78"
              stroke={Ink}
              strokeWidth="1.9"
              strokeLinecap="round"
            />
            <path
              d="M179 70 L187 79 L176 82"
              stroke={Ink}
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M186 108 Q162 128 138 108"
              stroke={Sage}
              strokeWidth="1.9"
              strokeLinecap="round"
            />
            <path
              d="M145 116 L137 107 L148 104"
              stroke={Sage}
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Panneau bois réemployé */}
            <path
              d="M228 60 V136"
              stroke={Ink}
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <path
              d="M204 70 H252 L260 79 L252 88 H204 Z"
              fill={Ochre}
              fillOpacity="0.32"
              stroke={Ink}
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <path
              d="M208 96 H248 V112 H208 L200 104 Z"
              fill={White}
              stroke={Ink}
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
          </>
        )

      // =====================================================================
      // 2. MODULE FEU / GAZ
      // =====================================================================
      case 'feu-bois-mort-ramassage':
        // Croquis 2 branches mortes + flamme aérienne
        return (
          <>
            {renderSketchBase(160, 88, 56, 44)}
            {/* Flamme simple au trait + cœur Ocre */}
            <path
              d="M160 40 C160 40 186 68 186 90 C186 106 174 116 160 116 C146 116 134 106 134 90 C134 77 142 66 147 60 C148 69 153 71 155 66 C158 56 160 40 160 40 Z"
              fill={White}
              fillOpacity="0.7"
              stroke={Ink}
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path
              d="M160 72 C160 72 172 84 172 96 C172 104 166.5 109 160 109 C153.5 109 148 104 148 96 C148 84 160 72 160 72 Z"
              fill={Ochre}
              fillOpacity="0.55"
              stroke={Ink}
              strokeWidth="1.5"
            />
            {/* Branches mortes croisées */}
            <path
              d="M118 130 L202 114 M118 114 L202 130"
              stroke={Ink}
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <path
              d="M190 120 L204 110 M130 124 L114 128"
              stroke={Ink}
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          </>
        )

      case 'feu-couvercles-cuisson':
        // Croquis marmite avec couvercle posé + vapeur légère
        return (
          <>
            {renderSketchBase(160, 90, 62, 40)}
            {/* Marmite */}
            <path
              d="M112 72 H208 V112 C208 122 200 128 190 128 H130 C120 128 112 122 112 112 Z"
              fill={White}
              fillOpacity="0.75"
              stroke={Ink}
              strokeWidth="2"
              strokeLinejoin="round"
            />
            {/* Anses */}
            <path
              d="M112 84 H100 C96 84 96 92 100 92 H112 M208 84 H220 C224 84 224 92 220 92 H208"
              stroke={Ink}
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            {/* Couvercle bien fermé */}
            <path
              d="M106 72 C106 62 124 58 160 58 C196 58 214 62 214 72 Z"
              fill={SageLight}
              fillOpacity="0.4"
              stroke={Ink}
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path
              d="M148 58 C148 50 172 50 172 58"
              stroke={Ink}
              strokeWidth="2"
              strokeLinecap="round"
            />
            {/* Vapeurs fines */}
            <path
              d="M142 46 Q137 38 143 30 M178 46 Q183 38 177 30"
              stroke={Sage}
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            {/* 3 petites flammes douces dessous */}
            <path
              d="M140 136 C140 130 145 130 145 136 M158 136 C158 128 164 128 164 136 M176 136 C176 130 181 130 181 136"
              stroke={Ochre}
              strokeWidth="2"
              strokeLinecap="round"
            />
          </>
        )

      case 'feu-mutualisation-bouteilles':
        // Croquis 2 bouteilles consignées + flèche d'échange
        return (
          <>
            {renderSketchBase(160, 90, 66, 40)}
            {/* Bouteille 1 */}
            <rect
              x="98"
              y="64"
              width="42"
              height="68"
              rx="14"
              fill={White}
              fillOpacity="0.8"
              stroke={Ink}
              strokeWidth="2"
            />
            <path
              d="M108 64 V54 H130 V64 M114 54 V48 H124 V54"
              stroke={Ink}
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <line x1="106" y1="96" x2="132" y2="96" stroke={Ochre} strokeWidth="2.4" strokeLinecap="round" />
            {/* Bouteille 2 */}
            <rect
              x="180"
              y="70"
              width="38"
              height="62"
              rx="13"
              fill={SageLight}
              fillOpacity="0.3"
              stroke={Ink}
              strokeWidth="2"
            />
            <path
              d="M189 70 V60 H209 V70 M195 60 V55 H203 V60"
              stroke={Ink}
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            {/* Flèche consigne */}
            <path
              d="M134 42 Q160 28 186 42"
              stroke={Ink}
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <path
              d="M178 34 L187 42 L176 45"
              stroke={Ink}
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </>
        )

      case 'feu-foyers-centralises':
        // Croquis table à feu surélevée au-dessus d'une herbe intacte
        return (
          <>
            {renderSketchBase(160, 88, 66, 40)}
            {/* Trépied / table surélevée */}
            <path
              d="M104 96 L90 136 M216 96 L230 136 M160 96 V135"
              stroke={Ink}
              strokeWidth="2"
              strokeLinecap="round"
            />
            <rect
              x="92"
              y="88"
              width="136"
              height="10"
              rx="5"
              fill={White}
              stroke={Ink}
              strokeWidth="2"
            />
            {/* Flamme centrale */}
            <path
              d="M160 44 C160 44 178 62 178 75 C178 83 170 88 160 88 C150 88 142 83 142 75 C142 62 160 44 160 44 Z"
              fill={Ochre}
              fillOpacity="0.45"
              stroke={Ink}
              strokeWidth="1.9"
              strokeLinejoin="round"
            />
            {/* Brins d'herbe préservés dessous */}
            <path
              d="M126 136 L122 126 M130 136 L133 128 M188 136 L185 127 M192 136 L196 128"
              stroke={Sage}
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </>
        )

      case 'feu-allumage-naturel':
        // Croquis botanique pomme de pin + petites étincelles
        return (
          <>
            {renderSketchBase(154, 88, 54, 44)}
            {/* Pomme de pin au trait fin */}
            <path
              d="M150 42 C126 58 120 84 128 112 C133 126 142 132 150 132 C158 132 167 126 172 112 C180 84 174 58 150 42 Z"
              fill={White}
              fillOpacity="0.7"
              stroke={Ink}
              strokeWidth="2"
              strokeLinejoin="round"
            />
            {/* Écailles croisées délicates */}
            <path
              d="M132 72 Q150 84 168 72 M127 92 Q150 106 173 92 M132 112 Q150 122 168 112"
              stroke={Ink}
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <path
              d="M138 58 L162 118 M162 58 L138 118"
              stroke={Sage}
              strokeWidth="1.3"
              strokeOpacity="0.6"
              strokeLinecap="round"
            />
            {/* Étincelles naturelles Ocre */}
            <path
              d="M204 56 V70 M197 63 H211"
              stroke={Ochre}
              strokeWidth="2"
              strokeLinecap="round"
            />
            <circle cx="218" cy="46" r="2.8" fill={Ochre} />
            <circle cx="192" cy="84" r="2.2" fill={Ochre} />
          </>
        )

      // =====================================================================
      // 3. MODULE EAU
      // =====================================================================
      case 'eau-savons-biodegradables':
        // Croquis savon naturel + petite feuille gravée + 3 bulles aériennes
        return (
          <>
            {renderSketchBase(160, 92, 62, 40)}
            {/* Savon arrondi */}
            <rect
              x="108"
              y="84"
              width="104"
              height="44"
              rx="18"
              fill={White}
              fillOpacity="0.85"
              stroke={Ink}
              strokeWidth="2"
            />
            {/* Petite feuille au centre du savon */}
            <path
              d="M148 110 C148 98 160 94 170 97 C168 108 159 115 148 110 Z"
              fill={SageLight}
              fillOpacity="0.55"
              stroke={Ink}
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <path d="M148 111 L162 101" stroke={Ink} strokeWidth="1.3" strokeLinecap="round" />
            {/* Bulles fines */}
            <circle cx="206" cy="56" r="14" fill={White} fillOpacity="0.6" stroke={Ink} strokeWidth="1.7" />
            <path d="M201 50 A8 8 0 0 1 209 48" stroke={Ochre} strokeWidth="1.6" strokeLinecap="round" />
            <circle cx="176" cy="44" r="7.5" stroke={Sage} strokeWidth="1.6" />
            <circle cx="106" cy="64" r="9" stroke={Ink} strokeWidth="1.5" strokeOpacity="0.65" />
          </>
        )

      case 'eau-vaisselle-trois-bacs':
        // Croquis 3 bassines épurées numérotées 1, 2, 3
        return (
          <>
            {renderSketchBase(160, 94, 86, 36)}
            {[
              { x: 64, label: '1', fill: Ochre, op: 0.25 },
              { x: 132, label: '2', fill: SageLight, op: 0.35 },
              { x: 200, label: '3', fill: White, op: 0.8 },
            ].map((b) => (
              <g key={b.label} transform={`translate(${b.x} 76)`}>
                <path
                  d="M0 0 H56 L50 54 H6 Z"
                  fill={b.fill}
                  fillOpacity={b.op}
                  stroke={Ink}
                  strokeWidth="1.9"
                  strokeLinejoin="round"
                />
                <path
                  d="M7 14 Q18 10 28 14 T49 14"
                  stroke={Ink}
                  strokeWidth="1.4"
                  strokeOpacity="0.55"
                  strokeLinecap="round"
                />
                <text
                  x="28"
                  y="39"
                  textAnchor="middle"
                  fill={Ink}
                  fontFamily="Poppins, sans-serif"
                  fontSize="13"
                  fontWeight="700"
                >
                  {b.label}
                </text>
              </g>
            ))}
            {/* Petites flèches discrètes au-dessus */}
            <path
              d="M114 58 H138 M182 58 H206"
              stroke={Sage}
              strokeWidth="1.7"
              strokeLinecap="round"
            />
            <path
              d="M133 53 L139 58 L133 63 M201 53 L207 58 L201 63"
              stroke={Sage}
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </>
        )

      case 'eau-recuperation-eaux-grises':
        // Croquis coupe d'entonnoir filtrant + goutte claire
        return (
          <>
            {renderSketchBase(160, 84, 58, 44)}
            {/* Entonnoir */}
            <path
              d="M104 38 H216 L180 100 H140 Z"
              fill={White}
              fillOpacity="0.75"
              stroke={Ink}
              strokeWidth="2"
              strokeLinejoin="round"
            />
            {/* 3 couches filtrantes fines */}
            <line x1="116" y1="58" x2="204" y2="58" stroke={Ochre} strokeWidth="1.8" strokeDasharray="5 4" strokeLinecap="round" />
            <line x1="127" y1="78" x2="193" y2="78" stroke={Sage} strokeWidth="1.8" strokeDasharray="2 5" strokeLinecap="round" />
            {/* Goutte pure dessous */}
            <path
              d="M160 110 C160 110 172 124 172 132 C172 138.6 166.6 144 160 144 C153.4 144 148 138.6 148 132 C148 124 160 110 160 110 Z"
              fill={SageLight}
              fillOpacity="0.45"
              stroke={Ink}
              strokeWidth="1.9"
              strokeLinejoin="round"
            />
          </>
        )

      case 'eau-douches-chrono':
        // Croquis pommeau douche fin + chronomètre minimal
        return (
          <>
            {renderSketchBase(160, 88, 70, 40)}
            {/* Pommeau */}
            <path
              d="M78 44 H116 Q130 44 130 58 V64"
              stroke={Ink}
              strokeWidth="2.1"
              strokeLinecap="round"
            />
            <path
              d="M108 74 C108 62 118 58 130 58 C142 58 152 62 152 74 Z"
              fill={White}
              stroke={Ink}
              strokeWidth="1.9"
              strokeLinejoin="round"
            />
            <path
              d="M118 84 V110 M130 84 V118 M142 84 V110"
              stroke={Sage}
              strokeWidth="1.7"
              strokeDasharray="4 6"
              strokeLinecap="round"
            />
            {/* Chronomètre épuré */}
            <circle cx="212" cy="94" r="32" fill={White} fillOpacity="0.8" stroke={Ink} strokeWidth="2" />
            <path d="M204 56 H220 M212 56 V62" stroke={Ink} strokeWidth="2" strokeLinecap="round" />
            <path d="M212 94 L212 72 A22 22 0 0 1 232 86 Z" fill={Ochre} fillOpacity="0.45" />
            <path d="M212 94 V72 M212 94 L228 87" stroke={Ink} strokeWidth="2" strokeLinecap="round" />
            <circle cx="212" cy="94" r="2.8" fill={Ink} />
          </>
        )

      case 'eau-gourdes-zero-bouteille':
        // Croquis jerrican + gourde réutilisable
        return (
          <>
            {renderSketchBase(160, 92, 68, 40)}
            {/* Jerrican minimal */}
            <rect
              x="82"
              y="58"
              width="66"
              height="74"
              rx="14"
              fill={White}
              fillOpacity="0.8"
              stroke={Ink}
              strokeWidth="2"
            />
            <path d="M98 58 V48 H120 V58" stroke={Ink} strokeWidth="1.9" strokeLinejoin="round" />
            <path d="M148 104 H164 V112" stroke={Ink} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="164" cy="120" r="3" fill={Ochre} />
            {/* Gourde réutilisable */}
            <rect
              x="184"
              y="72"
              width="38"
              height="60"
              rx="12"
              fill={SageLight}
              fillOpacity="0.35"
              stroke={Ink}
              strokeWidth="2"
            />
            <path d="M194 72 V62 H212 V72 M198 62 C198 56 208 56 208 62" stroke={Ink} strokeWidth="1.8" strokeLinecap="round" />
          </>
        )

      // =====================================================================
      // 4. MODULE ALIMENTATION
      // =====================================================================
      case 'alim-repas-vegetariens':
        // Croquis bol simple + pousse végétale au-dessus
        return (
          <>
            {renderSketchBase(160, 92, 62, 40)}
            {/* Bol épuré */}
            <path
              d="M96 86 H224 C224 118 196 134 160 134 C124 134 96 118 96 86 Z"
              fill={White}
              fillOpacity="0.82"
              stroke={Ink}
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <line x1="120" y1="102" x2="200" y2="102" stroke={Ink} strokeWidth="1.3" strokeOpacity="0.25" strokeLinecap="round" />
            {/* Deux feuilles & légume minimal qui dépassent */}
            <path
              d="M160 86 V54"
              stroke={Ink}
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <path
              d="M160 72 C140 72 130 60 134 46 C148 46 158 56 160 72 Z"
              fill={SageLight}
              fillOpacity="0.55"
              stroke={Ink}
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <path
              d="M160 66 C162 50 172 40 186 42 C184 56 174 68 160 66 Z"
              fill={Ochre}
              fillOpacity="0.32"
              stroke={Ink}
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
          </>
        )

      case 'alim-circuits-courts-saison':
        // Croquis cagette maraîcher + produits ronds + petit soleil
        return (
          <>
            {renderSketchBase(160, 92, 68, 40)}
            {/* Fruits/légumes simples au-dessus de la cagette */}
            <circle cx="128" cy="76" r="15" fill={Ochre} fillOpacity="0.35" stroke={Ink} strokeWidth="1.9" />
            <circle cx="162" cy="72" r="17" fill={SageLight} fillOpacity="0.45" stroke={Ink} strokeWidth="1.9" />
            <circle cx="194" cy="78" r="14" fill={White} stroke={Ink} strokeWidth="1.9" />
            {/* Cagette légère */}
            <rect
              x="94"
              y="84"
              width="132"
              height="48"
              rx="10"
              fill={White}
              fillOpacity="0.88"
              stroke={Ink}
              strokeWidth="2"
            />
            <line x1="94" y1="100" x2="226" y2="100" stroke={Ink} strokeWidth="1.5" />
            <line x1="94" y1="116" x2="226" y2="116" stroke={Ink} strokeWidth="1.5" />
            {/* Petit soleil discret */}
            <circle cx="242" cy="46" r="9" fill={Ochre} fillOpacity="0.5" stroke={Ink} strokeWidth="1.5" />
          </>
        )

      case 'alim-vrac-grand-conditionnement':
        // Croquis 3 bocaux en verre minimalistes
        return (
          <>
            {renderSketchBase(160, 92, 74, 38)}
            {[
              { x: 84, y: 66, w: 42, h: 66, fill: Ochre, op: 0.25 },
              { x: 138, y: 54, w: 46, h: 78, fill: SageLight, op: 0.35 },
              { x: 196, y: 72, w: 40, h: 60, fill: White, op: 0.85 },
            ].map((jar) => (
              <g key={jar.x}>
                <rect
                  x={jar.x}
                  y={jar.y}
                  width={jar.w}
                  height={jar.h}
                  rx="10"
                  fill={White}
                  fillOpacity="0.82"
                  stroke={Ink}
                  strokeWidth="1.9"
                />
                <rect
                  x={jar.x + 6}
                  y={jar.y + jar.h * 0.4}
                  width={jar.w - 12}
                  height={jar.h * 0.48}
                  rx="5"
                  fill={jar.fill}
                  fillOpacity={jar.op}
                />
                <path
                  d={`M${jar.x + 7} ${jar.y} V${jar.y - 8} H${jar.x + jar.w - 7} V${jar.y}`}
                  stroke={Ink}
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
              </g>
            ))}
          </>
        )

      case 'alim-pesee-antigaspi':
        // Croquis balance de cuisine simple & aiguille légère
        return (
          <>
            {renderSketchBase(160, 92, 58, 42)}
            {/* Plateau supérieur */}
            <path
              d="M112 56 H208 L198 68 H122 Z"
              fill={Ochre}
              fillOpacity="0.3"
              stroke={Ink}
              strokeWidth="1.9"
              strokeLinejoin="round"
            />
            <line x1="160" y1="68" x2="160" y2="82" stroke={Ink} strokeWidth="2.2" />
            {/* Corps de balance */}
            <rect
              x="110"
              y="82"
              width="100"
              height="52"
              rx="16"
              fill={White}
              fillOpacity="0.88"
              stroke={Ink}
              strokeWidth="2"
            />
            <circle cx="160" cy="108" r="18" stroke={Ink} strokeWidth="1.8" />
            <path d="M160 108 L170 98" stroke={Sage} strokeWidth="2.2" strokeLinecap="round" />
            <circle cx="160" cy="108" r="2.5" fill={Ink} />
          </>
        )

      case 'alim-gouters-maison':
        // Croquis miche de pain frais + pomme simple
        return (
          <>
            {renderSketchBase(160, 96, 72, 36)}
            {/* Miche de pain au trait */}
            <path
              d="M84 132 C84 94 110 76 146 76 C182 76 204 94 204 132 Z"
              fill={Ochre}
              fillOpacity="0.26"
              stroke={Ink}
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path
              d="M116 90 L124 106 M144 86 L152 104 M170 92 L177 106"
              stroke={Ink}
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            {/* Pomme simple */}
            <circle
              cx="224"
              cy="114"
              r="18"
              fill={SageLight}
              fillOpacity="0.45"
              stroke={Ink}
              strokeWidth="1.9"
            />
            <path
              d="M224 96 V86 M224 90 C230 84 238 85 238 91 C233 94 228 94 224 90 Z"
              stroke={Ink}
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </>
        )

      // =====================================================================
      // 5. MODULE GOODIES / MATOS
      // =====================================================================
      case 'matos-inventaire-reemploi':
        // Croquis presse-papiers checklist + caisse matériel
        return (
          <>
            {renderSketchBase(160, 88, 70, 42)}
            {/* Presse-papiers */}
            <rect
              x="86"
              y="46"
              width="74"
              height="88"
              rx="12"
              fill={White}
              fillOpacity="0.88"
              stroke={Ink}
              strokeWidth="2"
            />
            <rect
              x="108"
              y="38"
              width="30"
              height="14"
              rx="5"
              fill={Ochre}
              fillOpacity="0.4"
              stroke={Ink}
              strokeWidth="1.8"
            />
            {[72, 94, 114].map((y) => (
              <g key={y}>
                <path
                  d={`M100 ${y} L104 ${y + 4} L111 ${y - 4}`}
                  stroke={Sage}
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <line
                  x1="120"
                  y1={y}
                  x2="146"
                  y2={y}
                  stroke={Ink}
                  strokeWidth="1.6"
                  strokeOpacity="0.55"
                  strokeLinecap="round"
                />
              </g>
            ))}
            {/* Caisse matériel sobre */}
            <rect
              x="178"
              y="84"
              width="62"
              height="50"
              rx="10"
              fill={SageLight}
              fillOpacity="0.28"
              stroke={Ink}
              strokeWidth="2"
            />
            <line x1="178" y1="100" x2="240" y2="100" stroke={Ink} strokeWidth="1.6" />
            <line x1="202" y1="92" x2="216" y2="92" stroke={Ink} strokeWidth="2" strokeLinecap="round" />
          </>
        )

      case 'matos-goodies-utiles-zero-gadget':
        // Croquis boussole / rose des vents délicate
        return (
          <>
            {renderSketchBase(160, 86, 54, 44)}
            <circle cx="160" cy="86" r="44" fill={White} fillOpacity="0.8" stroke={Ink} strokeWidth="2" />
            <circle cx="160" cy="86" r="35" stroke={Ink} strokeWidth="1.2" strokeOpacity="0.3" strokeDasharray="3 4" />
            {/* Aiguille boussole */}
            <path
              d="M160 52 L169 86 L160 120 L151 86 Z"
              fill={White}
              stroke={Ink}
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <path
              d="M160 52 L169 86 H151 Z"
              fill={Ochre}
              fillOpacity="0.55"
              stroke={Ink}
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <circle cx="160" cy="86" r="3.5" fill={Ink} />
          </>
        )

      case 'matos-seconde-main-deguisements':
        // Croquis cintre + tunique récup avec une petite pièce cousue
        return (
          <>
            {renderSketchBase(160, 90, 62, 42)}
            {/* Crochet & cintre */}
            <path
              d="M160 44 C160 36 167 32 172 35 C176 37 175 43 169 46 L160 52"
              stroke={Ink}
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M160 52 L106 80 Q102 83 106 86 H214 Q218 83 214 80 Z"
              fill={White}
              stroke={Ink}
              strokeWidth="2"
              strokeLinejoin="round"
            />
            {/* Tissu suspendu + pièce patchwork */}
            <path
              d="M120 86 V132 H200 V86"
              fill={White}
              fillOpacity="0.75"
              stroke={Ink}
              strokeWidth="1.9"
              strokeLinejoin="round"
            />
            <rect
              x="136"
              y="100"
              width="22"
              height="18"
              rx="4"
              fill={Ochre}
              fillOpacity="0.35"
              stroke={Ink}
              strokeWidth="1.5"
              strokeDasharray="3 2"
            />
            <rect
              x="166"
              y="104"
              width="18"
              height="16"
              rx="4"
              fill={SageLight}
              fillOpacity="0.45"
              stroke={Ink}
              strokeWidth="1.5"
            />
          </>
        )

      case 'matos-atelier-reparation':
        // Croquis tente scout + rustine cousue + fil & aiguille
        return (
          <>
            {renderSketchBase(160, 90, 66, 42)}
            {/* Tente au trait */}
            <path
              d="M94 134 L160 48 L226 134 Z"
              fill={White}
              fillOpacity="0.8"
              stroke={Ink}
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path
              d="M160 92 L144 134 M160 92 L176 134"
              stroke={Ink}
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            {/* Rustine cousue sur la toile */}
            <rect
              x="126"
              y="88"
              width="20"
              height="16"
              rx="4"
              fill={Ochre}
              fillOpacity="0.4"
              stroke={Ink}
              strokeWidth="1.6"
              strokeDasharray="3 2"
            />
            {/* Fil souple qui part de la couture */}
            <path
              d="M126 96 Q104 88 92 100 Q80 110 70 100"
              stroke={Sage}
              strokeWidth="1.6"
              strokeDasharray="3 3"
              strokeLinecap="round"
            />
          </>
        )

      case 'matos-vaisselle-durable':
        // Croquis quart scout + gamelle durable
        return (
          <>
            {renderSketchBase(160, 94, 68, 38)}
            {/* Quart métal */}
            <path
              d="M92 72 H152 V116 C152 126 144 132 134 132 H110 C100 132 92 126 92 116 Z"
              fill={White}
              fillOpacity="0.85"
              stroke={Ink}
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path
              d="M152 84 H164 C172 84 176 90 176 98 C176 106 172 112 164 112 H152"
              stroke={Ink}
              strokeWidth="2"
              strokeLinecap="round"
            />
            <circle cx="122" cy="102" r="9" fill={Ochre} fillOpacity="0.4" />
            {/* Gamelle réutilisable */}
            <rect
              x="188"
              y="92"
              width="58"
              height="40"
              rx="10"
              fill={SageLight}
              fillOpacity="0.32"
              stroke={Ink}
              strokeWidth="2"
            />
            <path
              d="M184 92 H250 C250 84 244 82 238 82 H196 C190 82 184 84 184 92 Z"
              fill={White}
              stroke={Ink}
              strokeWidth="1.9"
              strokeLinejoin="round"
            />
          </>
        )

      // =====================================================================
      // 6. MODULE DÉCHETS
      // =====================================================================
      case 'dechets-point-tri-pedagogique':
        // Croquis abri léger + 3 bacs de tri sans texte criard
        return (
          <>
            {renderSketchBase(160, 92, 80, 38)}
            {/* Petit toit d'abri bois */}
            <path
              d="M72 62 L160 38 L248 62"
              stroke={Ink}
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* 3 bacs fins */}
            {[
              { x: 92, tint: Ochre, op: 0.3 },
              { x: 142, tint: SageLight, op: 0.45 },
              { x: 192, tint: White, op: 0.85 },
            ].map((bin) => (
              <g key={bin.x} transform={`translate(${bin.x} 74)`}>
                <path
                  d="M-3 0 H39"
                  stroke={Ink}
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                <rect
                  x="0"
                  y="6"
                  width="36"
                  height="52"
                  rx="8"
                  fill={bin.tint}
                  fillOpacity={bin.op}
                  stroke={Ink}
                  strokeWidth="1.9"
                />
                <circle cx="18" cy="32" r="6" stroke={Ink} strokeWidth="1.4" strokeOpacity="0.55" />
              </g>
            ))}
          </>
        )

      case 'dechets-compost-camp':
        // Croquis composteur bois à lattes + petite pousse Nevet au sommet
        return (
          <>
            {renderSketchBase(160, 90, 62, 42)}
            {/* Composteur à lattes */}
            <rect
              x="108"
              y="78"
              width="104"
              height="56"
              rx="10"
              fill={White}
              fillOpacity="0.85"
              stroke={Ink}
              strokeWidth="2"
            />
            <line x1="108" y1="96" x2="212" y2="96" stroke={Ink} strokeWidth="1.6" />
            <line x1="108" y1="114" x2="212" y2="114" stroke={Ink} strokeWidth="1.6" />
            {/* Petite pousse qui sort */}
            <path d="M160 78 V46" stroke={Ink} strokeWidth="2" strokeLinecap="round" />
            <path
              d="M160 64 C140 64 132 52 136 40 C148 40 158 50 160 64 Z"
              fill={SageLight}
              fillOpacity="0.55"
              stroke={Ink}
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <path
              d="M160 58 C162 44 172 36 184 38 C182 50 172 60 160 58 Z"
              fill={Ochre}
              fillOpacity="0.35"
              stroke={Ink}
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
          </>
        )

      case 'dechets-objectif-sacs-reduits':
        // Croquis graphique simple de décroissance (3 barres + courbe descendante)
        return (
          <>
            {renderSketchBase(160, 92, 68, 38)}
            {/* 3 barres sobres décroissantes */}
            <rect x="96" y="64" width="28" height="68" rx="7" fill={White} stroke={Ink} strokeWidth="1.9" />
            <rect x="146" y="84" width="28" height="48" rx="7" fill={SageLight} fillOpacity="0.45" stroke={Ink} strokeWidth="1.9" />
            <rect x="196" y="104" width="28" height="28" rx="7" fill={Ochre} fillOpacity="0.4" stroke={Ink} strokeWidth="1.9" />
            {/* Flèche descendante fine */}
            <path d="M104 48 Q156 58 214 86" stroke={Sage} strokeWidth="2" strokeLinecap="round" />
            <path d="M204 78 L216 87 L203 90" stroke={Sage} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </>
        )

      case 'dechets-dechetterie-clean-walk':
        // Croquis prairie propre + 3 étoiles fines de propreté
        return (
          <>
            {renderSketchBase(160, 96, 76, 36)}
            {/* Collines douces au trait */}
            <path
              d="M62 126 Q118 104 174 122 T258 118"
              stroke={Ink}
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            {/* Étoiles fines de propreté */}
            <path
              d="M160 44 L165 60 L181 65 L165 70 L160 86 L155 70 L139 65 L155 60 Z"
              fill={Ochre}
              fillOpacity="0.4"
              stroke={Ink}
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <path d="M114 64 V78 M107 71 H121" stroke={Sage} strokeWidth="1.8" strokeLinecap="round" />
            <path d="M206 58 V70 M200 64 H212" stroke={Ink} strokeWidth="1.7" strokeLinecap="round" />
          </>
        )

      case 'dechets-piles-rechargeables':
        // Croquis pile rechargeable + petit éclair Ocre + flèche de boucle
        return (
          <>
            {renderSketchBase(160, 88, 56, 44)}
            {/* Pile simple */}
            <rect
              x="130"
              y="50"
              width="60"
              height="82"
              rx="12"
              fill={White}
              fillOpacity="0.85"
              stroke={Ink}
              strokeWidth="2"
            />
            <path d="M148 50 V42 H172 V50" stroke={Ink} strokeWidth="2" strokeLinejoin="round" />
            {/* Éclair fin au centre */}
            <path
              d="M164 66 L149 93 H160 L156 116 L171 88 H160 Z"
              fill={Ochre}
              fillOpacity="0.55"
              stroke={Ink}
              strokeWidth="1.7"
              strokeLinejoin="round"
            />
            {/* Arcs de recharge autour */}
            <path d="M114 68 A48 48 0 0 0 114 114" stroke={Sage} strokeWidth="1.7" strokeLinecap="round" />
            <path d="M206 114 A48 48 0 0 0 206 68" stroke={Sage} strokeWidth="1.7" strokeLinecap="round" />
          </>
        )

      default:
        return (
          <>
            {renderSketchBase(160, 86, 54, 40)}
            <circle cx="160" cy="86" r="32" fill={White} stroke={Ink} strokeWidth="2" />
            <circle cx="160" cy="86" r="10" fill={Ochre} fillOpacity="0.45" />
          </>
        )
    }
  }

  return (
    <div
      className={`relative shrink-0 overflow-hidden border border-[#14274E]/8 ${VARIANT_CLASSES[variant]} ${className}`}
      style={{ backgroundColor: paper.bg }}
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
