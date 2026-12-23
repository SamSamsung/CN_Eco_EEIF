import type { CampBranch, Mission, ModuleId, ModuleTheme } from '../types'

/**
 * Définition des 6 modules thématiques et de leurs palettes d'ambiance
 * utilisées pour la transition de fond lente et immersive.
 */
export const MODULES: ModuleTheme[] = [
  {
    id: 'bois',
    label: 'Bois',
    shortLabel: 'Bois',
    subtitle: 'Constructions durables, bois local et réemploi en fin de camp',
    iconName: 'Trees',
    ambientBg: 'linear-gradient(145deg, #F6F8FC 0%, #EAF4EC 52%, #DCEEE0 100%)',
    ambientAccentOrb1: 'rgba(46, 111, 70, 0.18)',
    ambientAccentOrb2: 'rgba(255, 127, 0, 0.10)',
    primaryHex: '#2E6F46',
    softBgHex: '#EAF4EC',
    borderHex: '#B7DCBC',
    textHex: '#1F5132',
    badgeBgClass: 'bg-[#EAF4EC]',
    badgeTextClass: 'text-[#1F5132]',
    ringClass: 'ring-[#2E6F46]/20',
    barBgClass: 'bg-[#2E6F46]',
  },
  {
    id: 'feu_gaz',
    label: 'Feu / Gaz',
    shortLabel: 'Feu / Gaz',
    subtitle: 'Sobriété énergétique, cuisson maîtrisée et gestion des réchauds',
    iconName: 'Flame',
    ambientBg: 'linear-gradient(145deg, #F6F8FC 0%, #FFF3E6 52%, #FDE5CC 100%)',
    ambientAccentOrb1: 'rgba(255, 127, 0, 0.20)',
    ambientAccentOrb2: 'rgba(37, 55, 128, 0.09)',
    primaryHex: '#E06D00',
    softBgHex: '#FFF3E6',
    borderHex: '#F9CFA3',
    textHex: '#9A4700',
    badgeBgClass: 'bg-[#FFF3E6]',
    badgeTextClass: 'text-[#9A4700]',
    ringClass: 'ring-[#FF7F00]/25',
    barBgClass: 'bg-[#FF7F00]',
  },
  {
    id: 'eau',
    label: 'Eau',
    shortLabel: 'Eau',
    subtitle: 'Préservation de la ressource, vaisselle raisonnée et savons doux',
    iconName: 'Droplets',
    ambientBg: 'linear-gradient(145deg, #F6F8FC 0%, #E7F0FA 52%, #D8E6F7 100%)',
    ambientAccentOrb1: 'rgba(37, 55, 128, 0.16)',
    ambientAccentOrb2: 'rgba(46, 111, 70, 0.14)',
    primaryHex: '#255296',
    softBgHex: '#EAF1FA',
    borderHex: '#C2D5F0',
    textHex: '#253780',
    badgeBgClass: 'bg-[#EAF1FA]',
    badgeTextClass: 'text-[#253780]',
    ringClass: 'ring-[#255296]/20',
    barBgClass: 'bg-[#255296]',
  },
  {
    id: 'alimentation',
    label: 'Alimentation',
    shortLabel: 'Alimentation',
    subtitle: 'Menus de saison, circuits courts et lutte contre le gaspillage',
    iconName: 'Utensils',
    ambientBg: 'linear-gradient(145deg, #F6F8FC 0%, #EEF6EA 52%, #E1EFDA 100%)',
    ambientAccentOrb1: 'rgba(82, 148, 96, 0.22)',
    ambientAccentOrb2: 'rgba(255, 127, 0, 0.10)',
    primaryHex: '#3B7D4F',
    softBgHex: '#EDF6EE',
    borderHex: '#C2E0C7',
    textHex: '#245735',
    badgeBgClass: 'bg-[#EDF6EE]',
    badgeTextClass: 'text-[#245735]',
    ringClass: 'ring-[#3B7D4F]/20',
    barBgClass: 'bg-[#3B7D4F]',
  },
  {
    id: 'goodies_matos',
    label: 'Goodies / Matos',
    shortLabel: 'Matos',
    subtitle: 'Achats raisonnés, seconde main, mutualisation et entretien durable',
    iconName: 'Backpack',
    ambientBg: 'linear-gradient(145deg, #F6F8FC 0%, #EAEFFA 52%, #DCE4F7 100%)',
    ambientAccentOrb1: 'rgba(37, 55, 128, 0.16)',
    ambientAccentOrb2: 'rgba(255, 127, 0, 0.10)',
    primaryHex: '#253780',
    softBgHex: '#ECEFF9',
    borderHex: '#C5D0EC',
    textHex: '#253780',
    badgeBgClass: 'bg-[#ECEFF9]',
    badgeTextClass: 'text-[#253780]',
    ringClass: 'ring-[#253780]/20',
    barBgClass: 'bg-[#253780]',
  },
  {
    id: 'dechets',
    label: 'Déchets',
    shortLabel: 'Déchets',
    subtitle: 'Réduction à la source, tri sélectif exemplaire et compostage',
    iconName: 'Recycle',
    ambientBg: 'linear-gradient(145deg, #F6F8FC 0%, #E7F4EF 52%, #D7ECE4 100%)',
    ambientAccentOrb1: 'rgba(43, 118, 98, 0.18)',
    ambientAccentOrb2: 'rgba(124, 196, 138, 0.18)',
    primaryHex: '#2B7662',
    softBgHex: '#E8F4F0',
    borderHex: '#B9DDD1',
    textHex: '#1D5446',
    badgeBgClass: 'bg-[#E8F4F0]',
    badgeTextClass: 'text-[#1D5446]',
    ringClass: 'ring-[#2B7662]/20',
    barBgClass: 'bg-[#2B7662]',
  },
]

export const MODULE_MAP: Record<ModuleId, ModuleTheme> = MODULES.reduce(
  (acc, mod) => {
    acc[mod.id] = mod
    return acc
  },
  {} as Record<ModuleId, ModuleTheme>,
)

/**
 * Retourne les modules actifs selon la branche du camp :
 * - BM (Branche Moyenne) & QG : les 6 modules complets.
 * - BC (Branche Cadette) : 5 modules (sans « Feu / Gaz »).
 */
export function getModulesForBranch(branch?: CampBranch): ModuleTheme[] {
  if (branch === 'BC') {
    return MODULES.filter((mod) => mod.id !== 'feu_gaz')
  }
  return MODULES
}

/**
 * Catalogue des missions par module.
 *
 * NOTE DE MAINTENANCE :
 * - Les missions du module `bois` sont les missions officielles validées.
 * - Les missions des 5 autres modules (`feu_gaz`, `eau`, `alimentation`,
 *   `goodies_matos`, `dechets`) sont des propositions réalistes prêtes à
 *   l'emploi ; elles sont regroupées clairement par bloc afin de faciliter
 *   leur remplacement ultérieur par le QG.
 */
export const CATALOG_MISSIONS: Mission[] = [
  // =========================================================================
  // 1. MODULE BOIS (Missions officielles intégrées à la lettre)
  // =========================================================================
  {
    id: 'bois-eco-visu',
    moduleId: 'bois',
    title: 'Eco-visu',
    description:
      "Réduction de l'utilisation des planches au profit des écorces d'arbre directement. En utilisant de la peinture biodégradable sur les arbres ou en taillant SEULEMENT l'écorce des arbres, par exemple, les panneaux peuvent être remplacés.",
  },
  {
    id: 'bois-methodes-construction',
    moduleId: 'bois',
    title: 'Méthodes de construction',
    description:
      'Ne pas utiliser des clous pour les constructions, le bois devient inutilisable. Utiliser des vis ou le tenon-mortaise.',
  },
  {
    id: 'bois-local',
    moduleId: 'bois',
    title: 'Bois Local',
    description: 'Utiliser du bois local et de proximité.',
  },
  {
    id: 'bois-nique-veillee-finale',
    moduleId: 'bois',
    title: 'Nique la veillée finale (merci Pierre)',
    description:
      "Ne pas brûler le bois et l'emmener à des spots qui réutilisent le bois (ex : une scierie).",
  },
  {
    id: 'bois-auto-recyclage',
    moduleId: 'bois',
    title: 'Auto-recyclage',
    description:
      "Réutiliser le bois déjà utilisé du camp, non essentiel, pour d'autres constructions au sein du camp même. Par exemple : réutiliser les planches du concours de char pour les visuels au bois du fil vert.",
  },

  // =========================================================================
  // 2. MODULE FEU / GAZ (Placeholders réalistes — facilement remplaçables)
  // =========================================================================
  {
    id: 'feu-bois-mort-ramassage',
    moduleId: 'feu_gaz',
    title: 'Bois mort uniquement pour les feux',
    description:
      'Alimenter les feux de camp et feux de cuisine exclusivement avec du bois mort sec ramassé au sol, sans couper d’arbres vivants ni brûler de bois traité ou peint.',
  },
  {
    id: 'feu-couvercles-cuisson',
    moduleId: 'feu_gaz',
    title: 'Cuisson économe en gaz',
    description:
      'Utiliser systématiquement des couvercles sur les marmites, couper les aliments en morceaux homogènes et éteindre les feux dès la fin d’ébullition pour réduire jusqu’à 30 % la consommation de gaz.',
  },
  {
    id: 'feu-mutualisation-bouteilles',
    moduleId: 'feu_gaz',
    title: 'Mutualisation & consignes des bouteilles',
    description:
      'Dimensionner au plus juste la commande de bouteilles de gaz, vérifier les joints avant départ et privilégier des consignes locales plutôt que des cartouches jetables.',
  },
  {
    id: 'feu-foyers-centralises',
    moduleId: 'feu_gaz',
    title: 'Foyers raisonnés & sécurisés',
    description:
      'Limiter le nombre de foyers ouverts sur le terrain en regroupant les veillées, en surélevant les feux ou en réutilisant un foyer déjà existant afin de préserver les sols.',
  },
  {
    id: 'feu-allumage-naturel',
    moduleId: 'feu_gaz',
    title: 'Zéro allume-feu chimique',
    description:
      'Remplacer totalement les cubes allume-feu pétrochimiques par des alternatives naturelles (pommes de pin, copeaux secs, écorces de bouleau ou papier kraft non imprimé).',
  },

  // =========================================================================
  // 3. MODULE EAU (Placeholders réalistes — facilement remplaçables)
  // =========================================================================
  {
    id: 'eau-savons-biodegradables',
    moduleId: 'eau',
    title: 'Savons & produits 100 % biodégradables',
    description:
      'Fournir et vérifier l’usage exclusif de savons de Marseille véritable, shampoings solides et liquides vaisselle écolabellisés sans phosphates ni microplastiques sur tout le camp.',
  },
  {
    id: 'eau-vaisselle-trois-bacs',
    moduleId: 'eau',
    title: 'Vaisselle en 3 bacs optimisée',
    description:
      'Mettre en place le système des 3 bacs (grattage à sec + lavage chaud + rinçage) avec un filtre à graisses pour diviser par trois la consommation d’eau quotidienne.',
  },
  {
    id: 'eau-recuperation-eaux-grises',
    moduleId: 'eau',
    title: 'Puits perdu & gestion des eaux grises',
    description:
      'Installer un bac dégraisseur naturel (paille/graviers) à distance des cours d’eau et récupérer l’eau de rinçage claire ou de cuisson refroidie pour arroser ou nettoyer.',
  },
  {
    id: 'eau-douches-chrono',
    moduleId: 'eau',
    title: 'Douches raisonnées & robinets stop-eau',
    description:
      'Équiper les rampes d’eau de mousseurs ou vannes à fermeture rapide et sensibiliser chaque équipe à des douches courtes (3 à 4 minutes) sans gaspillage.',
  },
  {
    id: 'eau-gourdes-zero-bouteille',
    moduleId: 'eau',
    title: 'Zéro bouteille d’eau plastique',
    description:
      'Remplacer les packs d’eau en bouteille par des jerricans alimentaires rechargeables, des gourdes personnelles et un suivi quotidien de potabilité.',
  },

  // =========================================================================
  // 4. MODULE ALIMENTATION (Placeholders réalistes — facilement remplaçables)
  // =========================================================================
  {
    id: 'alim-repas-vegetariens',
    moduleId: 'alimentation',
    title: 'Menus majoritairement végétariens',
    description:
      'Intégrer au moins 50 % de repas végétariens équilibrés et gourmands dans la grille de menus du camp (légumineuses, céréales complètes, légumes de saison).',
  },
  {
    id: 'alim-circuits-courts-saison',
    moduleId: 'alimentation',
    title: 'Produits de saison & producteurs locaux',
    description:
      'Construire le bon de commande intendance autour de fruits et légumes d’été de saison achetés auprès de maraîchers, boulangers ou coopératives proches du lieu de camp.',
  },
  {
    id: 'alim-vrac-grand-conditionnement',
    moduleId: 'alimentation',
    title: 'Achats en vrac et grands formats',
    description:
      'Bannir les portions individuelles (compotes en gourde, biscuits suremballés, sauces en sachets) au profit de conditionnements familiaux et de contenants réutilisables.',
  },
  {
    id: 'alim-pesee-antigaspi',
    moduleId: 'alimentation',
    title: 'Défi anti-gaspillage & cuisine des restes',
    description:
      'Ajuster précisément les grammages par tranche d’âge, peser les restes en fin de repas pour sensibiliser les jeunes et prévoir des recettes malines pour réutiliser le pain et les légumes.',
  },
  {
    id: 'alim-gouters-maison',
    moduleId: 'alimentation',
    title: 'Goûters faits maison ou simples',
    description:
      'Remplacer les gâteaux industriels suremballés par du pain frais, chocolat en tablette grand format, fruits de saison ou gâteaux préparés en camp.',
  },

  // =========================================================================
  // 5. MODULE GOODIES / MATOS (Placeholders réalistes — facilement remplaçables)
  // =========================================================================
  {
    id: 'matos-inventaire-reemploi',
    moduleId: 'goodies_matos',
    title: 'Inventaire complet avant tout achat',
    description:
      'Vérifier systématiquement le local matériel du GL et mutualiser avec d’autres unités EEIF avant de valider un seul achat neuf sur les bons de commande.',
  },
  {
    id: 'matos-goodies-utiles-zero-gadget',
    moduleId: 'goodies_matos',
    title: 'Zéro goodies jetables ou gadgets',
    description:
      'Supprimer les bracelets plastique, autocollants superflus et t-shirts à usage unique ; si un souvenir de camp est prévu, privilégier un objet durable, utile et labellisé (ou fait main).',
  },
  {
    id: 'matos-seconde-main-deguisements',
    moduleId: 'goodies_matos',
    title: 'Déguisements & décors 100 % récup',
    description:
      'Confectionner les costumes, décors d’imaginaire et accessoires de grands jeux uniquement à partir de seconde main (ressourceries, draps récupérés, carton réemployé).',
  },
  {
    id: 'matos-atelier-reparation',
    moduleId: 'goodies_matos',
    title: 'Atelier entretien & réparation du matériel',
    description:
      'Organiser un temps dédié en fin de camp pour réparer les tentes, affûter les outils, sécher les toiles et inventorier le matériel afin de prolonger sa durée de vie.',
  },
  {
    id: 'matos-vaisselle-durable',
    moduleId: 'goodies_matos',
    title: 'Zéro vaisselle jetable',
    description:
      'Interdire gobelets, assiettes et couverts jetables (même en carton/PLA) en utilisant exclusivement les quarts, gamelles personnelles et bacs réutilisables pour les fêtes et veillées.',
  },

  // =========================================================================
  // 6. MODULE DÉCHETS (Placeholders réalistes — facilement remplaçables)
  // =========================================================================
  {
    id: 'dechets-point-tri-pedagogique',
    moduleId: 'dechets',
    title: 'Station de tri claire et pédagogique',
    description:
      'Installer dès le premier jour une zone de tri visible (recyclables, verre, biodéchets, tout-venant) avec une signalétique claire adaptée aux consignes de la commune d’accueil.',
  },
  {
    id: 'dechets-compost-camp',
    moduleId: 'dechets',
    title: 'Compostage des biodéchets',
    description:
      'Mettre en place un composteur de camp (ou un partenariat avec un agriculteur/propriétaire local) pour valoriser 100 % des épluchures et déchets organiques végétaux.',
  },
  {
    id: 'dechets-objectif-sacs-reduits',
    moduleId: 'dechets',
    title: 'Suivi du volume de déchets du camp',
    description:
      'Compter chaque semaine le nombre de sacs d’ordures ménagères produits, afficher l’évolution au coin info du camp et fixer un objectif collectif de réduction.',
  },
  {
    id: 'dechets-dechetterie-clean-walk',
    moduleId: 'dechets',
    title: 'Ratissage « Laisser le lieu plus propre »',
    description:
      'Planifier un ratissage complet du terrain en équipe (mégots, ficelles, micro-plastiques) et un passage organisé en déchetterie locale pour tout déchet spécifique.',
  },
  {
    id: 'dechets-piles-rechargeables',
    moduleId: 'dechets',
    title: 'Gestion des déchets dangereux & piles',
    description:
      'Privilégier les lampes rechargeables et prévoir une boîte de collecte spécifique pour les piles usagées, huiles de cuisson et déchets médicaux à rapporter en point dédié.',
  },
]
