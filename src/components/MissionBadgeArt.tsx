import { MODULE_MAP } from '../data/missions'
import type { ModuleId } from '../types'

interface MissionBadgeArtProps {
  missionId: string
  moduleId: ModuleId
  isCustom?: boolean
  size?: 'sm' | 'md' | 'lg'
}

const SIZE_CLASSES = {
  sm: 'h-9 w-9 rounded-[10px]',
  md: 'h-11 w-11 rounded-[12px]',
  lg: 'h-12 w-12 rounded-[12px]',
} as const

const SVG_SIZE_CLASSES = {
  sm: 'h-6 w-6',
  md: 'h-7 w-7',
  lg: 'h-8 w-8',
} as const

/**
 * Visuel graphique dédié (format logo miniature, trait fin bicolore inspiré de eeif.org)
 * permettant de distinguer visuellement chaque mission de chaque module.
 */
export function MissionBadgeArt({
  missionId,
  moduleId,
  isCustom = false,
  size = 'md',
}: MissionBadgeArtProps) {
  const theme = MODULE_MAP[moduleId]
  const stroke = theme.primaryHex
  const accent = '#14274e'
  const soft = theme.softBgHex

  const renderGlyph = () => {
    if (isCustom) {
      return (
        <>
          <circle cx="16" cy="16" r="10.5" stroke={stroke} strokeWidth="1.8" />
          <path
            d="M16 9.5L18.2 13.8L22.5 16L18.2 18.2L16 22.5L13.8 18.2L9.5 16L13.8 13.8L16 9.5Z"
            fill={accent}
            fillOpacity="0.22"
            stroke={accent}
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <circle cx="16" cy="16" r="1.8" fill={stroke} />
        </>
      )
    }

    switch (missionId) {
      // =====================================================================
      // MODULE BOIS
      // =====================================================================
      case 'bois-eco-visu':
        // Tronc avec écorce gravée / peinte en feuille éco
        return (
          <>
            <path
              d="M10 6.5C10 5.4 12.7 4.5 16 4.5C19.3 4.5 22 5.4 22 6.5V25.5C22 26.6 19.3 27.5 16 27.5C12.7 27.5 10 26.6 10 25.5V6.5Z"
              fill="#ffffff"
              stroke={stroke}
              strokeWidth="1.8"
            />
            <ellipse
              cx="16"
              cy="6.5"
              rx="6"
              ry="2"
              stroke={stroke}
              strokeWidth="1.5"
            />
            <path
              d="M13 17C13 13.5 16.5 12 19 12.5C18.5 15.5 16.8 18.5 13 17Z"
              fill={accent}
              fillOpacity="0.28"
              stroke={accent}
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <path
              d="M13 21.5H18.5M14.5 24H17.5"
              stroke={stroke}
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </>
        )

      case 'bois-methodes-construction':
        // Assemblage tenon-mortaise + vis réutilisable
        return (
          <>
            <path
              d="M5.5 11H13V14H17V11H26.5V17H19.5V14.5H12.5V17H5.5V11Z"
              fill="#ffffff"
              stroke={stroke}
              strokeWidth="1.7"
              strokeLinejoin="round"
            />
            <path
              d="M16 18.5V26.5M13.5 21L18.5 19.8M13.5 23.8L18.5 22.6"
              stroke={accent}
              strokeWidth="1.7"
              strokeLinecap="round"
            />
            <path
              d="M12.5 7.5H19.5"
              stroke={accent}
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </>
        )

      case 'bois-local':
        // Repère géographique contenant un sapin (bois de proximité)
        return (
          <>
            <path
              d="M16 27.5C16 27.5 24.5 20.4 24.5 13.5C24.5 8.8 20.7 5 16 5C11.3 5 7.5 8.8 7.5 13.5C7.5 20.4 16 27.5 16 27.5Z"
              fill="#ffffff"
              stroke={stroke}
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <path
              d="M16 9L12.2 14.5H14.5L11.8 18H20.2L17.5 14.5H19.8L16 9Z"
              fill={accent}
              fillOpacity="0.26"
              stroke={accent}
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <path
              d="M16 18V20.5"
              stroke={stroke}
              strokeWidth="1.7"
              strokeLinecap="round"
            />
          </>
        )

      case 'bois-nique-veillee-finale':
        // Scierie / rondins orientés vers le réemploi (flèche circulaire)
        return (
          <>
            <circle
              cx="12.5"
              cy="19.5"
              r="3.2"
              fill="#ffffff"
              stroke={stroke}
              strokeWidth="1.7"
            />
            <circle
              cx="19.5"
              cy="19.5"
              r="3.2"
              fill="#ffffff"
              stroke={stroke}
              strokeWidth="1.7"
            />
            <circle
              cx="16"
              cy="14"
              r="3.2"
              fill={accent}
              fillOpacity="0.22"
              stroke={accent}
              strokeWidth="1.7"
            />
            <path
              d="M7.5 12C9 7.8 12.2 5.5 16 5.5C20.2 5.5 23.6 8.3 24.6 12.2"
              stroke={stroke}
              strokeWidth="1.7"
              strokeLinecap="round"
            />
            <path
              d="M22.2 11.4L24.8 12.6L25.8 9.9"
              stroke={stroke}
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </>
        )

      case 'bois-auto-recyclage':
        // Planches en boucle d'auto-recyclage dans le camp
        return (
          <>
            <rect
              x="7.5"
              y="11"
              width="17"
              height="4"
              rx="1.2"
              fill="#ffffff"
              stroke={stroke}
              strokeWidth="1.7"
            />
            <rect
              x="7.5"
              y="17"
              width="17"
              height="4"
              rx="1.2"
              fill={accent}
              fillOpacity="0.22"
              stroke={accent}
              strokeWidth="1.7"
            />
            <path
              d="M10 8.5C12.5 5.8 18.8 5.5 22 8.2M22 23.5C19.5 26.2 13.2 26.5 10 23.8"
              stroke={stroke}
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <path
              d="M20.2 8.5H22.4V6.3M11.8 23.5H9.6V25.7"
              stroke={stroke}
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </>
        )

      // =====================================================================
      // MODULE FEU / GAZ
      // =====================================================================
      case 'feu-bois-mort-ramassage':
        // Branches mortes au sol + petite flamme propre
        return (
          <>
            <path
              d="M16 6.5C16 6.5 21 10.5 21 14.8C21 17.6 18.8 19.8 16 19.8C13.2 19.8 11 17.6 11 14.8C11 12.7 12.2 10.8 13.3 9.7C13.5 11.4 14.8 11.8 15.2 11C15.8 9.6 16 6.5 16 6.5Z"
              fill={accent}
              fillOpacity="0.26"
              stroke={accent}
              strokeWidth="1.7"
              strokeLinejoin="round"
            />
            <path
              d="M7 22L25 25.5M25 22L7 25.5"
              stroke={stroke}
              strokeWidth="2"
              strokeLinecap="round"
            />
          </>
        )

      case 'feu-couvercles-cuisson':
        // Marmite avec couvercle hermétique + vapeur douce
        return (
          <>
            <path
              d="M8.5 14H23.5V22C23.5 23.7 22.2 25 20.5 25H11.5C9.8 25 8.5 23.7 8.5 22V14Z"
              fill="#ffffff"
              stroke={stroke}
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <path
              d="M6.5 14H25.5M13.5 11.2H18.5"
              stroke={accent}
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M12.5 8.2C12.5 7 13.4 6.5 13.4 5.5M19.5 8.2C19.5 7 20.4 6.5 20.4 5.5"
              stroke={stroke}
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </>
        )

      case 'feu-mutualisation-bouteilles':
        // Bouteille de gaz consignée
        return (
          <>
            <rect
              x="10.5"
              y="10.5"
              width="11"
              height="15"
              rx="3.5"
              fill="#ffffff"
              stroke={stroke}
              strokeWidth="1.8"
            />
            <path
              d="M13 10.5V8C13 7 13.8 6.5 14.8 6.5H17.2C18.2 6.5 19 7 19 8V10.5"
              stroke={stroke}
              strokeWidth="1.7"
            />
            <path
              d="M16 14.5C16 14.5 18.5 16.7 18.5 18.6C18.5 20 17.4 21 16 21C14.6 21 13.5 20 13.5 18.6C13.5 16.7 16 14.5 16 14.5Z"
              fill={accent}
              fillOpacity="0.3"
              stroke={accent}
              strokeWidth="1.5"
            />
          </>
        )

      case 'feu-foyers-centralises':
        // Foyer surélevé / cercle de pierres sécurisé
        return (
          <>
            <path
              d="M16 7C16 7 20 10.2 20 13.5C20 15.7 18.2 17.5 16 17.5C13.8 17.5 12 15.7 12 13.5C12 10.2 16 7 16 7Z"
              fill={accent}
              fillOpacity="0.25"
              stroke={accent}
              strokeWidth="1.7"
            />
            <path
              d="M7 20.5H25M9.5 20.5L7.5 26M22.5 20.5L24.5 26M16 20.5V25.5"
              stroke={stroke}
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </>
        )

      case 'feu-allumage-naturel':
        // Pomme de pin naturelle + étincelle
        return (
          <>
            <path
              d="M16 7C12.2 10 10.5 14 11.2 19.5C11.6 22.8 13.6 25 16 25C18.4 25 20.4 22.8 20.8 19.5C21.5 14 19.8 10 16 7Z"
              fill="#ffffff"
              stroke={stroke}
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <path
              d="M12.2 14L19.8 18M19.8 14L12.2 18M13 21L19 21"
              stroke={stroke}
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            <path
              d="M23.5 8.5L24.5 6.5L25.5 8.5L27.5 9.5L25.5 10.5L24.5 12.5L23.5 10.5L21.5 9.5L23.5 8.5Z"
              fill={accent}
            />
          </>
        )

      // =====================================================================
      // MODULE EAU
      // =====================================================================
      case 'eau-savons-biodegradables':
        // Savon solide + bulles douces + feuille
        return (
          <>
            <rect
              x="7"
              y="14"
              width="14.5"
              height="10"
              rx="4.5"
              fill="#ffffff"
              stroke={stroke}
              strokeWidth="1.8"
            />
            <path
              d="M11 19H17.5"
              stroke={stroke}
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <circle
              cx="21.5"
              cy="10"
              r="3"
              fill={accent}
              fillOpacity="0.22"
              stroke={accent}
              strokeWidth="1.6"
            />
            <circle cx="15" cy="9" r="1.8" stroke={stroke} strokeWidth="1.5" />
          </>
        )

      case 'eau-vaisselle-trois-bacs':
        // 3 bassines alignées avec vague d'eau
        return (
          <>
            <path
              d="M5.5 13.5H11.5L10.7 21.5H6.3L5.5 13.5Z"
              fill="#ffffff"
              stroke={stroke}
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <path
              d="M13 13.5H19L18.2 21.5H13.8L13 13.5Z"
              fill={accent}
              fillOpacity="0.22"
              stroke={accent}
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <path
              d="M20.5 13.5H26.5L25.7 21.5H21.3L20.5 13.5Z"
              fill="#ffffff"
              stroke={stroke}
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <path
              d="M7.5 9.5C9.5 8 11.5 11 13.5 9.5C15.5 8 17.5 11 19.5 9.5C21.5 8 23 10.5 24.5 9.5"
              stroke={stroke}
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </>
        )

      case 'eau-recuperation-eaux-grises':
        // Filtre naturel (entonnoir + strates) + goutte claire
        return (
          <>
            <path
              d="M7 8H25L18.5 16.5V21L13.5 19V16.5L7 8Z"
              fill="#ffffff"
              stroke={stroke}
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <path
              d="M10.5 12H21.5"
              stroke={accent}
              strokeWidth="1.7"
              strokeLinecap="round"
            />
            <path
              d="M16 21.5C16 21.5 18.5 24 18.5 25.5C18.5 26.9 17.4 28 16 28C14.6 28 13.5 26.9 13.5 25.5C13.5 24 16 21.5 16 21.5Z"
              fill={accent}
              fillOpacity="0.28"
              stroke={accent}
              strokeWidth="1.5"
            />
          </>
        )

      case 'eau-douches-chrono':
        // Pommeau de douche + mini chrono
        return (
          <>
            <path
              d="M7 11.5C7 8.5 9.5 6.5 12.5 6.5H15.5C18.5 6.5 21 8.5 21 11.5H7Z"
              fill="#ffffff"
              stroke={stroke}
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <path
              d="M9.5 15V17.5M14 15V18.5M18.5 15V17"
              stroke={stroke}
              strokeWidth="1.7"
              strokeLinecap="round"
            />
            <circle
              cx="21.5"
              cy="21.5"
              r="4.5"
              fill="#ffffff"
              stroke={accent}
              strokeWidth="1.7"
            />
            <path
              d="M21.5 19.2V21.5L23.2 22.5"
              stroke={accent}
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </>
        )

      case 'eau-gourdes-zero-bouteille':
        // Gourde réutilisable avec goutte d'eau
        return (
          <>
            <rect
              x="10.5"
              y="10"
              width="11"
              height="16"
              rx="3"
              fill="#ffffff"
              stroke={stroke}
              strokeWidth="1.8"
            />
            <path
              d="M13 10V7.5H19V10M14.5 6H17.5"
              stroke={stroke}
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M16 14.5C16 14.5 18.8 17.4 18.8 19.3C18.8 20.9 17.5 22 16 22C14.5 22 13.2 20.9 13.2 19.3C13.2 17.4 16 14.5 16 14.5Z"
              fill={accent}
              fillOpacity="0.28"
              stroke={accent}
              strokeWidth="1.5"
            />
          </>
        )

      // =====================================================================
      // MODULE ALIMENTATION
      // =====================================================================
      case 'alim-repas-vegetariens':
        // Bol végétarien garni de jeunes pousses
        return (
          <>
            <path
              d="M7 16.5H25C25 21.5 21 25 16 25C11 25 7 21.5 7 16.5Z"
              fill="#ffffff"
              stroke={stroke}
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <path
              d="M16 16.5V9.5M16 13.5C13.2 13.5 11.5 11.8 11.5 9.2C14 9.2 15.7 10.8 16 13.5ZM16 12C18.5 12 20.5 10.5 20.5 8C18 8 16.3 9.5 16 12Z"
              fill={accent}
              fillOpacity="0.24"
              stroke={accent}
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
          </>
        )

      case 'alim-circuits-courts-saison':
        // Soleil + cagette de légumes locaux
        return (
          <>
            <circle
              cx="22"
              cy="9.5"
              r="3"
              fill={accent}
              fillOpacity="0.3"
              stroke={accent}
              strokeWidth="1.6"
            />
            <rect
              x="7"
              y="15.5"
              width="18"
              height="9.5"
              rx="2"
              fill="#ffffff"
              stroke={stroke}
              strokeWidth="1.8"
            />
            <path
              d="M7 20H25M11.5 15.5C11.5 12.8 13.5 11 16 11C18.5 11 20.5 12.8 20.5 15.5"
              stroke={stroke}
              strokeWidth="1.7"
              strokeLinecap="round"
            />
          </>
        )

      case 'alim-vrac-grand-conditionnement':
        // Bocal vrac rempli de céréales
        return (
          <>
            <rect
              x="9.5"
              y="10.5"
              width="13"
              height="15"
              rx="2.8"
              fill="#ffffff"
              stroke={stroke}
              strokeWidth="1.8"
            />
            <path
              d="M11 7.5H21V10.5H11V7.5Z"
              fill={accent}
              fillOpacity="0.26"
              stroke={accent}
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <path
              d="M13 16.5H19M13 20H17.5"
              stroke={stroke}
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </>
        )

      case 'alim-pesee-antigaspi':
        // Balance précise anti-gaspi
        return (
          <>
            <path
              d="M9 11H23L21.5 14.5H10.5L9 11Z"
              fill={accent}
              fillOpacity="0.25"
              stroke={accent}
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <rect
              x="8.5"
              y="17"
              width="15"
              height="8.5"
              rx="2.5"
              fill="#ffffff"
              stroke={stroke}
              strokeWidth="1.8"
            />
            <path
              d="M16 14.5V17M16 21.5L18.2 19.5"
              stroke={stroke}
              strokeWidth="1.7"
              strokeLinecap="round"
            />
            <circle cx="16" cy="21.5" r="1.3" fill={accent} />
          </>
        )

      case 'alim-gouters-maison':
        // Pain frais & fruit / carré chocolat
        return (
          <>
            <path
              d="M7 21.5C7 16 10.5 12.5 16 12.5C21.5 12.5 25 16 25 21.5C25 23.2 23.8 24.5 22 24.5H10C8.2 24.5 7 23.2 7 21.5Z"
              fill="#ffffff"
              stroke={stroke}
              strokeWidth="1.8"
            />
            <path
              d="M12 14.5L13.5 18M16.5 13.8L18 17.5M20.5 15L21.8 18"
              stroke={accent}
              strokeWidth="1.7"
              strokeLinecap="round"
            />
            <path
              d="M13.5 9.2C14.5 7.6 17.5 7.6 18.5 9.2"
              stroke={stroke}
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </>
        )

      // =====================================================================
      // MODULE GOODIES / MATOS
      // =====================================================================
      case 'matos-inventaire-reemploi':
        // Liste d'inventaire cochée
        return (
          <>
            <rect
              x="8.5"
              y="7.5"
              width="15"
              height="19"
              rx="2.5"
              fill="#ffffff"
              stroke={stroke}
              strokeWidth="1.8"
            />
            <path
              d="M12.5 6H19.5V9H12.5V6Z"
              fill={accent}
              fillOpacity="0.28"
              stroke={accent}
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <path
              d="M12 14.5L13.5 16L16.5 13M12 20L13.5 21.5L16.5 18.5M18.5 15H20.5M18.5 20.5H20.5"
              stroke={stroke}
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </>
        )

      case 'matos-goodies-utiles-zero-gadget':
        // Objet durable & utile (étoile boussole qualité)
        return (
          <>
            <circle
              cx="16"
              cy="16"
              r="9.5"
              fill="#ffffff"
              stroke={stroke}
              strokeWidth="1.8"
            />
            <path
              d="M16 9.5L18.2 14.2L22.5 16L18.2 17.8L16 22.5L13.8 17.8L9.5 16L13.8 14.2L16 9.5Z"
              fill={accent}
              fillOpacity="0.26"
              stroke={accent}
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
          </>
        )

      case 'matos-seconde-main-deguisements':
        // Cintre & pièce récup / seconde main
        return (
          <>
            <path
              d="M16 9.5C16 8 17.2 7 18.5 7C19.6 7 20.4 7.8 20.4 8.8C20.4 9.9 19.3 10.5 16 12L7.5 18.5C6.8 19.1 7.2 20.2 8.2 20.2H23.8C24.8 20.2 25.2 19.1 24.5 18.5L16 12Z"
              fill="#ffffff"
              stroke={stroke}
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <path
              d="M11 24H21"
              stroke={accent}
              strokeWidth="2"
              strokeLinecap="round"
            />
          </>
        )

      case 'matos-atelier-reparation':
        // Tente scoute + clé / couture réparation
        return (
          <>
            <path
              d="M6.5 23.5L16 8.5L25.5 23.5H6.5Z"
              fill="#ffffff"
              stroke={stroke}
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <path
              d="M16 15.5L13 23.5H19L16 15.5Z"
              fill={accent}
              fillOpacity="0.28"
              stroke={accent}
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <path
              d="M14.5 6.5L17.5 9.5"
              stroke={accent}
              strokeWidth="1.7"
              strokeLinecap="round"
            />
          </>
        )

      case 'matos-vaisselle-durable':
        // Quart scout métal réutilisable
        return (
          <>
            <path
              d="M8.5 11H21V21.5C21 23.4 19.4 25 17.5 25H12C10.1 25 8.5 23.4 8.5 21.5V11Z"
              fill="#ffffff"
              stroke={stroke}
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <path
              d="M21 13.5H23.2C24.5 13.5 25.5 14.5 25.5 15.8V17.7C25.5 19 24.5 20 23.2 20H21"
              stroke={stroke}
              strokeWidth="1.8"
            />
            <path
              d="M12 16.5L14.5 19L18 15"
              stroke={accent}
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </>
        )

      // =====================================================================
      // MODULE DÉCHETS
      // =====================================================================
      case 'dechets-point-tri-pedagogique':
        // 3 bacs de tri sélectif colorés
        return (
          <>
            <rect
              x="6"
              y="13"
              width="5.5"
              height="11.5"
              rx="1.2"
              fill="#ffffff"
              stroke={stroke}
              strokeWidth="1.6"
            />
            <rect
              x="13.2"
              y="11"
              width="5.6"
              height="13.5"
              rx="1.2"
              fill={accent}
              fillOpacity="0.25"
              stroke={accent}
              strokeWidth="1.6"
            />
            <rect
              x="20.5"
              y="13"
              width="5.5"
              height="11.5"
              rx="1.2"
              fill="#ffffff"
              stroke={stroke}
              strokeWidth="1.6"
            />
            <path
              d="M5.5 10.5H12M12.7 8.5H19.3M20 10.5H26.5"
              stroke={stroke}
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </>
        )

      case 'dechets-compost-camp':
        // Bac à compost + pousse verte
        return (
          <>
            <rect
              x="8"
              y="14.5"
              width="16"
              height="10.5"
              rx="2"
              fill="#ffffff"
              stroke={stroke}
              strokeWidth="1.8"
            />
            <path
              d="M8 18.5H24M8 22H24"
              stroke={stroke}
              strokeWidth="1.4"
            />
            <path
              d="M16 14.5V9M16 11.8C13.5 11.8 12 10.2 12 8C14.3 8 15.8 9.4 16 11.8ZM16 11C18.3 11 20 9.6 20 7.4C17.8 7.4 16.3 8.8 16 11Z"
              fill={accent}
              fillOpacity="0.26"
              stroke={accent}
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
          </>
        )

      case 'dechets-objectif-sacs-reduits':
        // Courbe descendante de réduction du volume de sacs
        return (
          <>
            <path
              d="M7 9V24.5H25"
              stroke={stroke}
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M10.5 12L15 16L18.5 14L23.5 20.5"
              stroke={accent}
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M20.5 20.8H23.8V17.5"
              stroke={accent}
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </>
        )

      case 'dechets-dechetterie-clean-walk':
        // Prairie propre & étoiles de propreté
        return (
          <>
            <path
              d="M6.5 23.5C10 20.5 13 20 16 21C19 22 22 21.5 25.5 19"
              stroke={stroke}
              strokeWidth="1.9"
              strokeLinecap="round"
            />
            <path
              d="M15 9L16.3 12.2L19.5 13.5L16.3 14.8L15 18L13.7 14.8L10.5 13.5L13.7 12.2L15 9Z"
              fill={accent}
              fillOpacity="0.28"
              stroke={accent}
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <circle cx="22" cy="10.5" r="1.6" fill={stroke} />
            <circle cx="9.5" cy="17.5" r="1.2" fill={accent} />
          </>
        )

      case 'dechets-piles-rechargeables':
        // Pile rechargeable avec éclair éco
        return (
          <>
            <rect
              x="10.5"
              y="9.5"
              width="11"
              height="16.5"
              rx="2.2"
              fill="#ffffff"
              stroke={stroke}
              strokeWidth="1.8"
            />
            <path
              d="M13.5 7H18.5V9.5H13.5V7Z"
              stroke={stroke}
              strokeWidth="1.7"
              strokeLinejoin="round"
            />
            <path
              d="M17 13L13.5 18H16.2L15 22.5L18.8 17H16.2L17 13Z"
              fill={accent}
              fillOpacity="0.32"
              stroke={accent}
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
          </>
        )

      default:
        return (
          <>
            <circle cx="16" cy="16" r="9.5" stroke={stroke} strokeWidth="1.8" />
            <circle
              cx="16"
              cy="16"
              r="4"
              fill={accent}
              fillOpacity="0.28"
              stroke={accent}
              strokeWidth="1.6"
            />
          </>
        )
    }
  }

  return (
    <div
      className={`flex shrink-0 items-center justify-center border ${SIZE_CLASSES[size]}`}
      style={{
        backgroundColor: soft,
        borderColor: theme.borderHex,
      }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={SVG_SIZE_CLASSES[size]}
      >
        {renderGlyph()}
      </svg>
    </div>
  )
}
