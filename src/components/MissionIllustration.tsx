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
 * Grandes illustrations éditoriales scénographiées (320×170) dans la palette officielle :
 * Bleu nuit (#14274E), Brume (#F5F6F9), Blanc (#FFFFFF), Sauge (#56705B),
 * Sauge clair (#A9C0A6) et Ocre feu (#E8A33D).
 *
 * Chaque mission dispose de sa propre scène illustrée lisible et immédiatement reconnaissable.
 */
export function MissionIllustration({
  missionId,
  moduleId,
  isCustom = false,
  variant = 'card',
  className = '',
}: MissionIllustrationProps) {
  const N = '#14274E' // Bleu nuit
  const B = '#F5F6F9' // Brume
  const W = '#FFFFFF' // Blanc
  const S = '#56705B' // Sauge
  const L = '#A9C0A6' // Sauge clair
  const O = '#E8A33D' // Ocre feu
  const OSoft = '#FDF1DC'
  const SSoft = '#EBF1EA'
  const NSoft = '#E7EDF6'

  const getBackdrop = () => {
    switch (moduleId) {
      case 'bois':
        return { sky: SSoft, hill1: '#DCE7DA', hill2: '#C7DAC4', sun: O }
      case 'feu_gaz':
        return { sky: OSoft, hill1: '#F3E3C8', hill2: '#E4CEAD', sun: O }
      case 'eau':
        return { sky: NSoft, hill1: '#D8E4F0', hill2: '#C3D6E8', sun: O }
      case 'alimentation':
        return { sky: '#F1F5EC', hill1: '#DDE8D5', hill2: '#C6D9BC', sun: O }
      case 'goodies_matos':
        return { sky: '#EEF1F7', hill1: '#DCE3F0', hill2: '#CAD5E8', sun: O }
      case 'dechets':
        return { sky: '#ECF3F0', hill1: '#D7E7E0', hill2: '#C2DBD1', sun: O }
    }
  }

  const bg = getBackdrop()

  const renderScene = () => {
    if (isCustom) {
      return (
        <>
          <rect width="320" height="170" fill={N} />
          <circle cx="255" cy="42" r="24" fill={O} opacity="0.92" />
          <circle cx="255" cy="42" r="34" fill={O} opacity="0.18" />
          <circle cx="58" cy="34" r="2.5" fill={W} opacity="0.85" />
          <circle cx="112" cy="24" r="2" fill={L} opacity="0.9" />
          <circle cx="185" cy="30" r="2.5" fill={W} opacity="0.8" />
          <path d="M0 132 Q80 96 175 124 T320 116 L320 170 L0 170 Z" fill={S} />
          <path d="M0 144 Q110 120 220 140 T320 134 L320 170 L0 170 Z" fill="#3F5644" />
          {/* Tente lumineuse de camp */}
          <path d="M98 142 L152 64 L206 142 Z" fill={W} stroke={N} strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M152 64 L170 142 L206 142 Z" fill={L} opacity="0.65" />
          <path d="M152 98 L134 142 L170 142 Z" fill={O} />
          {/* Étoile boussole d'initiative */}
          <path d="M152 34 L156 44 L166 48 L156 52 L152 62 L148 52 L138 48 L148 44 Z" fill={O} />
          {/* Sapins */}
          <path d="M52 138 L66 96 L80 138 Z" fill={L} />
          <path d="M236 138 L254 88 L272 138 Z" fill={L} />
        </>
      )
    }

    switch (missionId) {
      // =====================================================================
      // 1. MODULE BOIS
      // =====================================================================
      case 'bois-eco-visu':
        // Grand tronc d'arbre gravé/peint directement sur l'écorce + pinceau peinture bio
        return (
          <>
            <rect width="320" height="170" fill={bg.sky} />
            <circle cx="268" cy="38" r="20" fill={O} opacity="0.28" />
            <path d="M0 134 Q90 112 180 128 T320 122 L320 170 L0 170 Z" fill={L} />
            {/* Arbres en arrière-plan */}
            <path d="M36 132 L54 78 L72 132 Z" fill={S} opacity="0.55" />
            <path d="M250 132 L272 72 L294 132 Z" fill={S} opacity="0.55" />
            {/* Tronc central large texturé */}
            <rect x="122" y="42" width="76" height="120" rx="14" fill={S} stroke={N} strokeWidth="2.5" />
            <path d="M138 50 V154 M182 52 V150" stroke={N} strokeWidth="1.5" opacity="0.25" strokeDasharray="8 6" />
            {/* Feuillage haut entièrement cadré */}
            <circle cx="122" cy="36" r="24" fill={L} stroke={N} strokeWidth="2" />
            <circle cx="160" cy="28" r="26" fill={S} stroke={N} strokeWidth="2" />
            <circle cx="198" cy="36" r="22" fill={L} stroke={N} strokeWidth="2" />
            {/* Éco-visu peint directement sur l'écorce */}
            <rect x="134" y="72" width="52" height="52" rx="14" fill={W} opacity="0.94" stroke={N} strokeWidth="2" />
            <path d="M148 106 C148 88 164 82 174 86 C172 100 162 112 148 106 Z" fill={O} stroke={N} strokeWidth="1.8" />
            <path d="M148 108 L166 92" stroke={N} strokeWidth="2" strokeLinecap="round" />
            {/* Pinceau biodégradable */}
            <g transform="translate(216 78) rotate(24)">
              <rect x="0" y="18" width="12" height="44" rx="6" fill={O} stroke={N} strokeWidth="2" />
              <rect x="-2" y="12" width="16" height="9" rx="3" fill={W} stroke={N} strokeWidth="2" />
              <path d="M-2 12 C-2 0 14 0 14 12 Z" fill={S} stroke={N} strokeWidth="2" />
            </g>
          </>
        )

      case 'bois-methodes-construction':
        // Assemblage tenon-mortaise précis + vis réutilisable + badge sans clous
        return (
          <>
            <rect width="320" height="170" fill={bg.sky} />
            <path d="M0 138 Q120 120 320 136 L320 170 L0 170 Z" fill={bg.hill1} />
            {/* Poutre gauche avec mortaise */}
            <path d="M36 68 H134 V86 H112 V108 H134 V126 H36 Z" fill={O} stroke={N} strokeWidth="2.5" strokeLinejoin="round" />
            <path d="M48 82 H100 M48 112 H104" stroke={N} strokeWidth="1.5" opacity="0.25" strokeLinecap="round" />
            {/* Poutre droite avec tenon qui s'emboîte */}
            <path d="M162 68 H274 V126 H162 V108 H136 V86 H162 Z" fill={S} stroke={N} strokeWidth="2.5" strokeLinejoin="round" />
            <path d="M180 84 H258 M180 110 H252" stroke={W} strokeWidth="1.6" opacity="0.35" strokeLinecap="round" />
            {/* Vis réutilisable qui descend au-dessus de l'assemblage */}
            <g transform="translate(148 22)">
              <rect x="-12" y="0" width="24" height="8" rx="4" fill={N} />
              <rect x="-4" y="8" width="8" height="32" rx="3" fill={W} stroke={N} strokeWidth="2" />
              <path d="M-4 15 L4 18 M-4 22 L4 25 M-4 29 L4 32" stroke={N} strokeWidth="1.8" strokeLinecap="round" />
            </g>
            {/* Pastille Zéro clou (à gauche, hors de la coche de sélection) */}
            <circle cx="52" cy="36" r="18" fill={W} stroke={N} strokeWidth="2" />
            <path d="M52 25 V47 M46 25 H58" stroke={S} strokeWidth="2.4" strokeLinecap="round" />
            <path d="M40 24 L64 48" stroke={O} strokeWidth="3" strokeLinecap="round" />
          </>
        )

      case 'bois-local':
        // Forêt locale reliée par un court chemin à une tente de camp + pin Ocre
        return (
          <>
            <rect width="320" height="170" fill={bg.sky} />
            <circle cx="262" cy="38" r="18" fill={O} />
            <path d="M0 128 Q85 94 175 118 T320 110 L320 170 L0 170 Z" fill={bg.hill1} />
            <path d="M0 142 Q125 118 240 138 T320 132 L320 170 L0 170 Z" fill={L} />
            {/* Forêt locale à gauche */}
            <path d="M44 128 L66 64 L88 128 Z" fill={S} stroke={N} strokeWidth="2" strokeLinejoin="round" />
            <path d="M74 132 L98 76 L122 132 Z" fill="#465E4B" stroke={N} strokeWidth="2" strokeLinejoin="round" />
            <rect x="63" y="128" width="6" height="12" fill={N} />
            <rect x="95" y="132" width="6" height="12" fill={N} />
            {/* Chemin court en pointillés */}
            <path d="M118 136 Q165 120 206 134" stroke={N} strokeWidth="2.8" strokeDasharray="6 6" strokeLinecap="round" fill="none" />
            {/* Tente scout locale à droite */}
            <path d="M204 136 L238 86 L272 136 Z" fill={W} stroke={N} strokeWidth="2.2" strokeLinejoin="round" />
            <path d="M238 108 L228 136 H248 Z" fill={O} />
            {/* Grand repère de proximité */}
            <path d="M160 96 C160 96 184 74 184 54 C184 40.7 173.3 30 160 30 C146.7 30 136 40.7 136 54 C136 74 160 96 160 96 Z" fill={N} stroke={W} strokeWidth="2.5" />
            <circle cx="160" cy="54" r="10" fill={O} />
          </>
        )

      case 'bois-nique-veillee-finale':
        // Rondins réutilisés transportés vers la scierie locale (zéro bois brûlé)
        return (
          <>
            <rect width="320" height="170" fill={bg.sky} />
            <path d="M0 134 Q140 116 320 132 L320 170 L0 170 Z" fill={L} />
            {/* Atelier Scierie à droite */}
            <rect x="196" y="72" width="90" height="66" rx="10" fill={W} stroke={N} strokeWidth="2.4" />
            <path d="M188 76 L241 42 L294 76 Z" fill={N} stroke={N} strokeWidth="2" strokeLinejoin="round" />
            <rect x="224" y="100" width="34" height="38" rx="6" fill={S} />
            <circle cx="241" cy="64" r="8" fill={O} />
            {/* Pile de rondins propres à gauche */}
            <g>
              <circle cx="66" cy="122" r="13" fill={O} stroke={N} strokeWidth="2.2" />
              <circle cx="94" cy="122" r="13" fill={O} stroke={N} strokeWidth="2.2" />
              <circle cx="122" cy="122" r="13" fill={O} stroke={N} strokeWidth="2.2" />
              <circle cx="80" cy="100" r="13" fill={W} stroke={N} strokeWidth="2.2" />
              <circle cx="108" cy="100" r="13" fill={W} stroke={N} strokeWidth="2.2" />
              <circle cx="94" cy="78" r="13" fill={S} stroke={N} strokeWidth="2.2" />
            </g>
            {/* Grande flèche courbe de réemploi vers la scierie */}
            <path d="M120 62 Q158 34 192 56" stroke={N} strokeWidth="3.2" strokeLinecap="round" fill="none" />
            <path d="M182 44 L195 57 L178 62" stroke={N} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            {/* Mini flamme barrée */}
            <circle cx="52" cy="40" r="16" fill={W} stroke={N} strokeWidth="2" />
            <path d="M52 30 C52 30 58 35 58 41 C58 44.5 55.3 47 52 47 C48.7 47 46 44.5 46 41 C46 35 52 30 52 30 Z" fill={O} />
            <path d="M41 29 L63 51" stroke={N} strokeWidth="2.6" strokeLinecap="round" />
          </>
        )

      case 'bois-auto-recyclage':
        // Char en bois transformé en totem/visuel du fil vert via boucle d'auto-recyclage
        return (
          <>
            <rect width="320" height="170" fill={bg.sky} />
            <path d="M0 136 Q160 120 320 136 L320 170 L0 170 Z" fill={L} />
            {/* Char en bois à gauche */}
            <rect x="44" y="88" width="74" height="32" rx="8" fill={O} stroke={N} strokeWidth="2.4" />
            <line x1="44" y1="104" x2="118" y2="104" stroke={N} strokeWidth="2" />
            <circle cx="62" cy="128" r="12" fill={W} stroke={N} strokeWidth="2.5" />
            <circle cx="100" cy="128" r="12" fill={W} stroke={N} strokeWidth="2.5" />
            <circle cx="62" cy="128" r="4" fill={N} />
            <circle cx="100" cy="128" r="4" fill={N} />
            {/* Boucle de transformation au centre */}
            <path d="M138 78 Q166 54 194 78" stroke={N} strokeWidth="3" strokeLinecap="round" fill="none" />
            <path d="M184 68 L196 79 L182 84" stroke={N} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <path d="M194 114 Q166 138 138 114" stroke={S} strokeWidth="3" strokeLinecap="round" fill="none" />
            <path d="M148 124 L136 113 L150 108" stroke={S} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            {/* Visuel bois / panneau fil vert à droite */}
            <rect x="236" y="54" width="12" height="86" rx="5" fill={N} />
            <rect x="206" y="64" width="72" height="22" rx="7" fill={S} stroke={N} strokeWidth="2.2" />
            <rect x="212" y="92" width="60" height="20" rx="7" fill={W} stroke={N} strokeWidth="2.2" />
            <circle cx="242" cy="44" r="11" fill={O} stroke={N} strokeWidth="2" />
          </>
        )

      // =====================================================================
      // 2. MODULE FEU / GAZ
      // =====================================================================
      case 'feu-bois-mort-ramassage':
        return (
          <>
            <rect width="320" height="170" fill={bg.sky} />
            <path d="M0 130 Q120 108 320 126 L320 170 L0 170 Z" fill={L} />
            {/* Arbres vivants intacts en arrière-plan */}
            <path d="M40 128 L64 56 L88 128 Z" fill={S} stroke={N} strokeWidth="2" strokeLinejoin="round" />
            <path d="M236 128 L260 52 L284 128 Z" fill={S} stroke={N} strokeWidth="2" strokeLinejoin="round" />
            {/* Branches mortes croisées + belle flamme ocre */}
            <path d="M112 136 L208 118 M112 118 L208 136" stroke={N} strokeWidth="7" strokeLinecap="round" />
            <path d="M160 44 C160 44 196 76 196 102 C196 122 180 134 160 134 C140 134 124 122 124 102 C124 85 135 72 142 64 C144 76 151 79 154 73 C158 62 160 44 160 44 Z" fill={O} stroke={N} strokeWidth="2.4" strokeLinejoin="round" />
            <path d="M160 80 C160 80 177 95 177 109 C177 119 169 126 160 126 C151 126 143 119 143 109 C143 95 160 80 160 80 Z" fill={W} opacity="0.88" />
          </>
        )

      case 'feu-couvercles-cuisson':
        return (
          <>
            <rect width="320" height="170" fill={bg.sky} />
            <rect x="44" y="138" width="232" height="12" rx="6" fill={N} />
            {/* Flammes gaz maîtrisées */}
            <path d="M128 136 C128 126 136 122 136 136 M156 136 C156 122 166 122 166 136 M186 136 C186 126 194 122 194 136" fill={O} stroke={N} strokeWidth="1.6" />
            {/* Marmite scout avec couvercle bien fermé */}
            <rect x="104" y="64" width="112" height="62" rx="16" fill={W} stroke={N} strokeWidth="2.6" />
            <path d="M88 80 H104 M216 80 H232" stroke={N} strokeWidth="4" strokeLinecap="round" />
            <rect x="96" y="54" width="128" height="14" rx="7" fill={S} stroke={N} strokeWidth="2.4" />
            <rect x="144" y="42" width="32" height="12" rx="6" fill={O} stroke={N} strokeWidth="2.2" />
            {/* Vapeurs légères */}
            <path d="M132 34 Q126 24 134 16 M188 34 Q194 24 186 16" stroke={S} strokeWidth="2.4" strokeLinecap="round" fill="none" />
            {/* Pastille -30% GAZ (à gauche, hors de la coche) */}
            <rect x="20" y="20" width="72" height="28" rx="14" fill={N} />
            <text x="56" y="38" textAnchor="middle" fill={O} fontFamily="Poppins, sans-serif" fontSize="11" fontWeight="800">
              -30% GAZ
            </text>
          </>
        )

      case 'feu-mutualisation-bouteilles':
        return (
          <>
            <rect width="320" height="170" fill={bg.sky} />
            <path d="M0 138 H320 V170 H0 Z" fill={bg.hill1} />
            {/* Deux bouteilles de gaz consignées */}
            <g transform="translate(86 44)">
              <rect x="0" y="24" width="54" height="76" rx="18" fill={N} stroke={N} strokeWidth="2.5" />
              <rect x="12" y="8" width="30" height="18" rx="8" fill={W} stroke={N} strokeWidth="2.4" />
              <rect x="14" y="48" width="26" height="22" rx="7" fill={O} />
            </g>
            <g transform="translate(178 50)">
              <rect x="0" y="22" width="50" height="72" rx="17" fill={S} stroke={N} strokeWidth="2.5" />
              <rect x="11" y="7" width="28" height="17" rx="8" fill={W} stroke={N} strokeWidth="2.4" />
              <circle cx="25" cy="58" r="10" fill={W} />
            </g>
            {/* Flèche circulaire consigne */}
            <path d="M130 34 Q160 18 190 34" stroke={N} strokeWidth="3" strokeLinecap="round" fill="none" />
            <path d="M180 24 L192 35 L177 38" stroke={N} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          </>
        )

      case 'feu-foyers-centralises':
        return (
          <>
            <rect width="320" height="170" fill={bg.sky} />
            {/* Sol herbeux préservé en bas */}
            <path d="M0 134 Q160 124 320 134 L320 170 L0 170 Z" fill={S} />
            <path d="M0 148 Q160 140 320 148 L320 170 L0 170 Z" fill={L} opacity="0.45" />
            {/* Table à feu surélevée préservant le sol */}
            <path d="M98 102 L82 146 M222 102 L238 146 M160 102 V144" stroke={N} strokeWidth="6" strokeLinecap="round" />
            <rect x="82" y="92" width="156" height="16" rx="8" fill={W} stroke={N} strokeWidth="2.5" />
            {/* Cercle de pierres + feu central */}
            <circle cx="112" cy="90" r="8" fill={L} stroke={N} strokeWidth="2" />
            <circle cx="208" cy="90" r="8" fill={L} stroke={N} strokeWidth="2" />
            <path d="M160 34 C160 34 190 58 190 76 C190 88 178 94 160 94 C142 94 130 88 130 76 C130 58 160 34 160 34 Z" fill={O} stroke={N} strokeWidth="2.4" />
            <path d="M160 58 C160 58 173 70 173 80 C173 87 167 90 160 90 C153 90 147 87 147 80 C147 70 160 58 160 58 Z" fill={W} opacity="0.9" />
          </>
        )

      case 'feu-allumage-naturel':
        return (
          <>
            <rect width="320" height="170" fill={bg.sky} />
            <path d="M0 138 Q160 124 320 138 L320 170 L0 170 Z" fill={bg.hill1} />
            {/* Grande pomme de pin stylisée */}
            <path d="M142 36 C108 58 98 92 108 124 C114 140 128 148 142 148 C156 148 170 140 176 124 C186 92 176 58 142 36 Z" fill={S} stroke={N} strokeWidth="2.6" />
            <path d="M114 78 L170 104 M170 78 L114 104 M112 110 L172 130 M172 110 L112 130" stroke={O} strokeWidth="2.2" strokeLinecap="round" />
            {/* Copeaux naturels & étincelles dorées */}
            <path d="M204 128 Q224 108 248 124 Q236 142 212 138 Z" fill={W} stroke={N} strokeWidth="2.2" />
            <path d="M226 40 L232 54 L246 60 L232 66 L226 80 L220 66 L206 60 L220 54 Z" fill={O} stroke={N} strokeWidth="1.8" />
            <circle cx="256" cy="40" r="5" fill={N} />
          </>
        )

      // =====================================================================
      // 3. MODULE EAU
      // =====================================================================
      case 'eau-savons-biodegradables':
        return (
          <>
            <rect width="320" height="170" fill={bg.sky} />
            <path d="M0 130 Q80 118 160 130 T320 126 L320 170 L0 170 Z" fill={bg.hill2} />
            {/* Porte-savon bois & savon de Marseille */}
            <rect x="84" y="122" width="152" height="14" rx="7" fill={O} stroke={N} strokeWidth="2.2" />
            <rect x="104" y="76" width="112" height="50" rx="20" fill={W} stroke={N} strokeWidth="2.5" />
            <path d="M138 102 C138 88 156 84 168 88 C166 102 154 112 138 102 Z" fill={S} />
            {/* Bulles pures flottantes */}
            <circle cx="228" cy="52" r="18" fill={W} opacity="0.85" stroke={N} strokeWidth="2" />
            <circle cx="222" cy="46" r="4" fill={L} />
            <circle cx="196" cy="36" r="10" fill={W} opacity="0.85" stroke={S} strokeWidth="2" />
            <circle cx="84" cy="56" r="12" fill={W} opacity="0.85" stroke={N} strokeWidth="2" />
          </>
        )

      case 'eau-vaisselle-trois-bacs':
        return (
          <>
            <rect width="320" height="170" fill={bg.sky} />
            <rect x="28" y="132" width="264" height="12" rx="6" fill={N} />
            {/* 3 bassines numérotées 1, 2, 3 */}
            {[
              { x: 42, fill: O, num: '1', text: N },
              { x: 126, fill: S, num: '2', text: W },
              { x: 210, fill: N, num: '3', text: W },
            ].map((bac) => (
              <g key={bac.num} transform={`translate(${bac.x} 66)`}>
                <path d="M0 0 H68 L60 66 H8 Z" fill={bac.fill} stroke={N} strokeWidth="2.4" strokeLinejoin="round" />
                <path d="M8 14 Q20 8 34 14 T60 14" stroke={W} strokeWidth="2.2" fill="none" opacity="0.7" />
                <circle cx="34" cy="40" r="13" fill={W} />
                <text x="34" y="45" textAnchor="middle" fill={N} fontFamily="Poppins, sans-serif" fontSize="14" fontWeight="800">
                  {bac.num}
                </text>
              </g>
            ))}
            {/* Flèches d'enchaînement */}
            <path d="M104 42 H132 M188 42 H216" stroke={N} strokeWidth="2.6" strokeLinecap="round" />
            <path d="M126 36 L134 42 L126 48 M210 36 L218 42 L210 48" stroke={N} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          </>
        )

      case 'eau-recuperation-eaux-grises':
        return (
          <>
            <rect width="320" height="170" fill={bg.sky} />
            {/* Coupe transversale filtre naturel (paille, graviers, sable) */}
            <path d="M88 28 H232 L192 104 H128 Z" fill={W} stroke={N} strokeWidth="2.6" strokeLinejoin="round" />
            <path d="M98 48 H222 L212 66 H108 Z" fill={O} opacity="0.85" />
            <path d="M109 68 H211 L202 84 H118 Z" fill={L} />
            <path d="M119 86 H201 L192 102 H128 Z" fill={S} />
            {/* Gouttes filtrées claires */}
            <path d="M160 114 C160 114 176 132 176 142 C176 151 169 158 160 158 C151 158 144 151 144 142 C144 132 160 114 160 114 Z" fill={N} stroke={W} strokeWidth="2" />
            <circle cx="155" cy="142" r="3" fill={W} />
          </>
        )

      case 'eau-douches-chrono':
        return (
          <>
            <rect width="320" height="170" fill={bg.sky} />
            {/* Pommeau de douche économe */}
            <path d="M56 32 H118 Q138 32 138 52 V58" stroke={N} strokeWidth="6" strokeLinecap="round" fill="none" />
            <path d="M104 68 C104 52 120 46 138 46 C156 46 172 52 172 68 Z" fill={S} stroke={N} strokeWidth="2.4" />
            <path d="M118 82 V112 M138 82 V124 M158 82 V112" stroke={N} strokeWidth="3.5" strokeLinecap="round" strokeDasharray="8 8" />
            {/* Grand chronomètre 3-4 min */}
            <circle cx="232" cy="96" r="40" fill={W} stroke={N} strokeWidth="3" />
            <rect x="222" y="46" width="20" height="8" rx="4" fill={O} stroke={N} strokeWidth="2" />
            <path d="M232 96 L232 68 A28 28 0 0 1 258 86 Z" fill={O} opacity="0.7" />
            <path d="M232 96 V70 M232 96 L252 88" stroke={N} strokeWidth="3" strokeLinecap="round" />
            <circle cx="232" cy="96" r="4.5" fill={N} />
          </>
        )

      case 'eau-gourdes-zero-bouteille':
        return (
          <>
            <rect width="320" height="170" fill={bg.sky} />
            <path d="M0 138 H320 V170 H0 Z" fill={bg.hill1} />
            {/* Jerrican alimentaire */}
            <rect x="52" y="48" width="84" height="94" rx="18" fill={W} stroke={N} strokeWidth="2.6" />
            <rect x="74" y="34" width="28" height="14" rx="6" fill={S} stroke={N} strokeWidth="2.2" />
            <path d="M136 108 H156 V118" stroke={N} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <path d="M156 122 C156 122 162 130 162 134 C162 137.3 159.3 140 156 140 C152.7 140 150 137.3 150 134 C150 130 156 122 156 122 Z" fill={O} />
            {/* Deux gourdes réutilisables */}
            <rect x="184" y="64" width="42" height="78" rx="14" fill={N} stroke={N} strokeWidth="2.4" />
            <rect x="195" y="50" width="20" height="14" rx="5" fill={O} stroke={N} strokeWidth="2" />
            <rect x="236" y="76" width="38" height="66" rx="13" fill={S} stroke={N} strokeWidth="2.4" />
            <rect x="246" y="62" width="18" height="14" rx="5" fill={W} stroke={N} strokeWidth="2" />
          </>
        )

      // =====================================================================
      // 4. MODULE ALIMENTATION
      // =====================================================================
      case 'alim-repas-vegetariens':
        return (
          <>
            <rect width="320" height="170" fill={bg.sky} />
            <path d="M0 136 H320 V170 H0 Z" fill={bg.hill1} />
            {/* Grand bol garni de légumes & jeunes pousses */}
            <circle cx="122" cy="74" r="24" fill={S} stroke={N} strokeWidth="2.2" />
            <circle cx="160" cy="64" r="26" fill={O} stroke={N} strokeWidth="2.2" />
            <circle cx="198" cy="76" r="22" fill={L} stroke={N} strokeWidth="2.2" />
            <path d="M76 86 H244 C244 128 208 148 160 148 C112 148 76 128 76 86 Z" fill={W} stroke={N} strokeWidth="2.8" strokeLinejoin="round" />
            <path d="M98 106 H222" stroke={N} strokeWidth="2.4" strokeLinecap="round" opacity="0.2" />
            {/* Feuille fraîche au sommet */}
            <path d="M160 54 C160 34 180 28 190 34 C186 48 174 58 160 54 Z" fill={S} stroke={N} strokeWidth="2" />
          </>
        )

      case 'alim-circuits-courts-saison':
        return (
          <>
            <rect width="320" height="170" fill={bg.sky} />
            <circle cx="256" cy="40" r="22" fill={O} />
            <path d="M0 132 Q160 116 320 132 L320 170 L0 170 Z" fill={L} />
            {/* Cagette maraîcher pleine de produits d'été */}
            <circle cx="118" cy="78" r="20" fill={O} stroke={N} strokeWidth="2.2" />
            <ellipse cx="166" cy="72" rx="22" ry="18" fill={S} stroke={N} strokeWidth="2.2" />
            <circle cx="206" cy="80" r="18" fill={W} stroke={N} strokeWidth="2.2" />
            <rect x="76" y="84" width="168" height="58" rx="14" fill={W} stroke={N} strokeWidth="2.6" />
            <line x1="76" y1="104" x2="244" y2="104" stroke={N} strokeWidth="2.2" />
            <line x1="76" y1="122" x2="244" y2="122" stroke={N} strokeWidth="2.2" />
            <rect x="138" y="96" width="44" height="14" rx="7" fill={N} />
          </>
        )

      case 'alim-vrac-grand-conditionnement':
        return (
          <>
            <rect width="320" height="170" fill={bg.sky} />
            <rect x="34" y="138" width="252" height="12" rx="6" fill={N} />
            {/* 3 bocaux grand format en vrac */}
            <g transform="translate(56 42)">
              <rect x="0" y="18" width="60" height="78" rx="14" fill={W} stroke={N} strokeWidth="2.4" />
              <rect x="8" y="42" width="44" height="46" rx="8" fill={O} opacity="0.85" />
              <rect x="8" y="6" width="44" height="12" rx="5" fill={S} stroke={N} strokeWidth="2" />
            </g>
            <g transform="translate(130 30)">
              <rect x="0" y="18" width="64" height="90" rx="15" fill={W} stroke={N} strokeWidth="2.4" />
              <rect x="8" y="40" width="48" height="60" rx="9" fill={L} />
              <rect x="8" y="6" width="48" height="12" rx="5" fill={N} />
            </g>
            <g transform="translate(208 48)">
              <rect x="0" y="18" width="56" height="72" rx="14" fill={W} stroke={N} strokeWidth="2.4" />
              <rect x="8" y="44" width="40" height="38" rx="8" fill={S} />
              <rect x="8" y="6" width="40" height="12" rx="5" fill={O} stroke={N} strokeWidth="2" />
            </g>
          </>
        )

      case 'alim-pesee-antigaspi':
        return (
          <>
            <rect width="320" height="170" fill={bg.sky} />
            <path d="M0 140 H320 V170 H0 Z" fill={bg.hill1} />
            {/* Balance anti-gaspillage */}
            <path d="M98 52 H222 L208 72 H112 Z" fill={O} stroke={N} strokeWidth="2.4" strokeLinejoin="round" />
            <rect x="150" y="72" width="20" height="18" fill={N} />
            <rect x="94" y="88" width="132" height="58" rx="20" fill={W} stroke={N} strokeWidth="2.6" />
            <circle cx="160" cy="117" r="20" fill={B} stroke={N} strokeWidth="2.2" />
            <path d="M160 117 L172 106" stroke={S} strokeWidth="3" strokeLinecap="round" />
            <circle cx="160" cy="117" r="4" fill={N} />
            {/* Badge ANTI-GASPI (à gauche, hors de la coche) */}
            <rect x="20" y="20" width="80" height="28" rx="14" fill={S} />
            <text x="60" y="38" textAnchor="middle" fill={W} fontFamily="Poppins, sans-serif" fontSize="11" fontWeight="700">
              ANTI-GASPI
            </text>
          </>
        )

      case 'alim-gouters-maison':
        return (
          <>
            <rect width="320" height="170" fill={bg.sky} />
            {/* Planche en bois avec miche de pain frais, chocolat et pomme */}
            <rect x="44" y="124" width="232" height="18" rx="9" fill={N} />
            <path d="M64 124 C64 80 96 62 142 62 C188 62 216 80 216 124 Z" fill={O} stroke={N} strokeWidth="2.6" />
            <path d="M104 76 L116 98 M140 72 L152 96 M174 78 L184 98" stroke={W} strokeWidth="3" strokeLinecap="round" />
            {/* Pomme de saison */}
            <circle cx="236" cy="104" r="22" fill={S} stroke={N} strokeWidth="2.4" />
            <path d="M236 82 V72 M236 76 C244 70 254 72 254 78 C248 82 242 82 236 76 Z" fill={L} stroke={N} strokeWidth="1.8" />
          </>
        )

      // =====================================================================
      // 5. MODULE GOODIES / MATOS
      // =====================================================================
      case 'matos-inventaire-reemploi':
        return (
          <>
            <rect width="320" height="170" fill={bg.sky} />
            {/* Grand presse-papiers inventaire + caisse matériel */}
            <rect x="64" y="30" width="96" height="118" rx="16" fill={W} stroke={N} strokeWidth="2.6" />
            <rect x="92" y="20" width="40" height="18" rx="7" fill={O} stroke={N} strokeWidth="2.2" />
            {[60, 88, 116].map((y) => (
              <g key={y}>
                <circle cx="88" cy={y} r="7" fill={S} />
                <path d={`M84 ${y} L87 ${y + 3} L92 ${y - 3}`} stroke={W} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <rect x="104" y={y - 4} width="40" height="8" rx="4" fill={L} />
              </g>
            ))}
            {/* Caisse local matériel */}
            <rect x="184" y="76" width="84" height="72" rx="14" fill={N} />
            <rect x="196" y="92" width="60" height="16" rx="6" fill={O} />
            <rect x="196" y="116" width="38" height="12" rx="6" fill={L} />
          </>
        )

      case 'matos-goodies-utiles-zero-gadget':
        return (
          <>
            <rect width="320" height="170" fill={bg.sky} />
            {/* Boussole / écusson durable au centre */}
            <circle cx="160" cy="86" r="52" fill={W} stroke={N} strokeWidth="3" />
            <circle cx="160" cy="86" r="40" fill={B} stroke={L} strokeWidth="2" strokeDasharray="5 4" />
            <path d="M160 44 L172 74 L202 86 L172 98 L160 128 L148 98 L118 86 L148 74 Z" fill={O} stroke={N} strokeWidth="2.2" strokeLinejoin="round" />
            <circle cx="160" cy="86" r="8" fill={N} />
            <circle cx="72" cy="54" r="10" fill={S} opacity="0.35" />
            <circle cx="248" cy="120" r="14" fill={L} opacity="0.6" />
          </>
        )

      case 'matos-seconde-main-deguisements':
        return (
          <>
            <rect width="320" height="170" fill={bg.sky} />
            {/* Cintre & cape / costume récup patchwork */}
            <path d="M160 44 C160 32 170 26 178 30 C184 33 184 42 174 46 L160 54" stroke={N} strokeWidth="3.5" strokeLinecap="round" fill="none" />
            <path d="M160 54 L78 96 Q72 100 78 106 H242 Q248 100 242 96 Z" fill={S} stroke={N} strokeWidth="2.5" strokeLinejoin="round" />
            <rect x="94" y="106" width="132" height="44" rx="14" fill={W} stroke={N} strokeWidth="2.4" />
            {/* Patchwork coloré */}
            <rect x="110" y="116" width="32" height="24" rx="7" fill={O} />
            <rect x="150" y="116" width="32" height="24" rx="7" fill={L} />
            <rect x="190" y="116" width="22" height="24" rx="7" fill={N} />
          </>
        )

      case 'matos-atelier-reparation':
        return (
          <>
            <rect width="320" height="170" fill={bg.sky} />
            <path d="M0 136 Q160 124 320 136 L320 170 L0 170 Z" fill={L} />
            {/* Tente scout entretenue & réparée */}
            <path d="M74 138 L160 38 L246 138 Z" fill={W} stroke={N} strokeWidth="2.8" strokeLinejoin="round" />
            <path d="M160 38 L194 138 L246 138 Z" fill={S} opacity="0.25" />
            <path d="M160 88 L138 138 H182 Z" fill={N} />
            {/* Pièce de couture / rustine propre sur la toile */}
            <rect x="114" y="88" width="26" height="20" rx="6" fill={O} stroke={N} strokeWidth="2" strokeDasharray="4 2" />
            <circle cx="62" cy="48" r="18" fill={S} stroke={W} strokeWidth="2.5" />
            <path d="M55 48 L60 53 L70 43" stroke={W} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          </>
        )

      case 'matos-vaisselle-durable':
        return (
          <>
            <rect width="320" height="170" fill={bg.sky} />
            <rect x="38" y="138" width="244" height="12" rx="6" fill={N} />
            {/* Quart métal scout */}
            <path d="M68 62 H146 V118 C146 130 136 138 124 138 H90 C78 138 68 130 68 118 Z" fill={W} stroke={N} strokeWidth="2.6" />
            <path d="M146 78 H162 C172 78 178 86 178 96 C178 106 172 114 162 114 H146" stroke={N} strokeWidth="4" fill="none" />
            <circle cx="107" cy="100" r="14" fill={O} />
            {/* Gamelle réutilisable */}
            <rect x="192" y="88" width="76" height="50" rx="14" fill={S} stroke={N} strokeWidth="2.6" />
            <rect x="188" y="78" width="84" height="14" rx="7" fill={L} stroke={N} strokeWidth="2.2" />
          </>
        )

      // =====================================================================
      // 6. MODULE DÉCHETS
      // =====================================================================
      case 'dechets-point-tri-pedagogique':
        return (
          <>
            <rect width="320" height="170" fill={bg.sky} />
            {/* Abri bois de la station de tri */}
            <path d="M40 54 L160 24 L280 54" stroke={N} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            {/* 3 bacs de tri distincts */}
            {[
              { x: 64, color: O, label: 'TRI' },
              { x: 132, color: S, label: 'BIO' },
              { x: 200, color: N, label: 'VERRE' },
            ].map((bin) => (
              <g key={bin.label} transform={`translate(${bin.x} 66)`}>
                <rect x="-4" y="0" width="64" height="12" rx="6" fill={bin.color} stroke={N} strokeWidth="2" />
                <rect x="0" y="14" width="56" height="68" rx="12" fill={W} stroke={N} strokeWidth="2.4" />
                <rect x="8" y="34" width="40" height="24" rx="8" fill={bin.color} opacity="0.22" />
                <text x="28" y="50" textAnchor="middle" fill={N} fontFamily="Poppins, sans-serif" fontSize="9.5" fontWeight="800">
                  {bin.label}
                </text>
              </g>
            ))}
          </>
        )

      case 'dechets-compost-camp':
        return (
          <>
            <rect width="320" height="170" fill={bg.sky} />
            <path d="M0 136 Q160 124 320 136 L320 170 L0 170 Z" fill={L} />
            {/* Composteur en bois à lattes */}
            <rect x="92" y="68" width="136" height="76" rx="16" fill={W} stroke={N} strokeWidth="2.6" />
            <line x1="92" y1="92" x2="228" y2="92" stroke={N} strokeWidth="2.2" />
            <line x1="92" y1="116" x2="228" y2="116" stroke={N} strokeWidth="2.2" />
            <rect x="108" y="76" width="104" height="10" rx="5" fill={O} opacity="0.7" />
            {/* Belle jeune pousse verte */}
            <path d="M160 68 V34" stroke={S} strokeWidth="3.5" strokeLinecap="round" />
            <path d="M160 54 C134 54 124 38 128 24 C146 24 158 36 160 54 Z" fill={S} stroke={N} strokeWidth="2" />
            <path d="M160 48 C184 48 194 34 190 22 C174 22 162 32 160 48 Z" fill={L} stroke={N} strokeWidth="2" />
          </>
        )

      case 'dechets-objectif-sacs-reduits':
        return (
          <>
            <rect width="320" height="170" fill={bg.sky} />
            {/* Panneau suivi volume de déchets en baisse */}
            <rect x="54" y="28" width="212" height="118" rx="20" fill={W} stroke={N} strokeWidth="2.6" />
            {/* Barres décroissantes S1 -> S2 -> S3 */}
            <rect x="86" y="56" width="34" height="68" rx="9" fill={N} opacity="0.25" />
            <rect x="143" y="78" width="34" height="46" rx="9" fill={S} />
            <rect x="200" y="100" width="34" height="24" rx="9" fill={O} />
            {/* Flèche de baisse */}
            <path d="M96 46 L160 68 L222 86" stroke={N} strokeWidth="3" strokeLinecap="round" fill="none" />
            <path d="M210 77 L224 87 L209 93" stroke={N} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          </>
        )

      case 'dechets-dechetterie-clean-walk':
        return (
          <>
            <rect width="320" height="170" fill={bg.sky} />
            <circle cx="262" cy="40" r="20" fill={O} />
            <path d="M0 120 Q85 92 175 112 T320 104 L320 170 L0 170 Z" fill={L} />
            <path d="M0 138 Q120 116 240 134 T320 126 L320 170 L0 170 Z" fill={S} />
            {/* Étoiles de propreté sur la prairie */}
            <path d="M148 42 L155 62 L175 69 L155 76 L148 96 L141 76 L121 69 L141 62 Z" fill={W} stroke={N} strokeWidth="2.2" strokeLinejoin="round" />
            <path d="M92 66 L96 76 L106 80 L96 84 L92 94 L88 84 L78 80 L88 76 Z" fill={O} />
            <path d="M208 62 L212 72 L222 76 L212 80 L208 90 L204 80 L194 76 L204 72 Z" fill={W} />
          </>
        )

      case 'dechets-piles-rechargeables':
        return (
          <>
            <rect width="320" height="170" fill={bg.sky} />
            {/* Grande pile rechargeable + éclair Ocre + boîte de collecte */}
            <rect x="86" y="42" width="66" height="100" rx="16" fill={W} stroke={N} strokeWidth="2.6" />
            <rect x="104" y="28" width="30" height="14" rx="6" fill={N} />
            <rect x="96" y="72" width="46" height="60" rx="10" fill={S} />
            <path d="M124 60 L106 96 H120 L114 124 L134 86 H120 L124 60 Z" fill={O} stroke={N} strokeWidth="1.8" strokeLinejoin="round" />
            {/* Boîte de collecte dédiée */}
            <rect x="178" y="84" width="76" height="58" rx="14" fill={N} />
            <rect x="192" y="96" width="48" height="10" rx="5" fill={L} />
            <circle cx="216" cy="124" r="9" fill={O} />
          </>
        )

      default:
        return (
          <>
            <rect width="320" height="170" fill={bg.sky} />
            <circle cx="160" cy="85" r="46" fill={W} stroke={N} strokeWidth="2.5" />
            <circle cx="160" cy="85" r="22" fill={O} />
          </>
        )
    }
  }

  return (
    <div
      className={`relative shrink-0 overflow-hidden border border-[#14274E]/8 ${VARIANT_CLASSES[variant]} ${className}`}
      style={{ backgroundColor: isCustom ? N : bg.sky }}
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
