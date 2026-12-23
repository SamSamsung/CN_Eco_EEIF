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
    ambientBg: 'linear-gradient(145deg, #F5F6F9 0%, #EAF0E8 52%, #DDE8DA 100%)',
    ambientAccentOrb1: 'rgba(86, 112, 91, 0.22)',
    ambientAccentOrb2: 'rgba(232, 163, 61, 0.14)',
    primaryHex: '#56705B',
    softBgHex: '#EDF3EC',
    borderHex: '#C8D8C6',
    textHex: '#354939',
    badgeBgClass: 'bg-[#EDF3EC]',
    badgeTextClass: 'text-[#354939]',
    ringClass: 'ring-[#56705B]/20',
    barBgClass: 'bg-[#56705B]',
  },
  {
    id: 'feu_gaz',
    label: 'Feu / Gaz',
    shortLabel: 'Feu / Gaz',
    subtitle: 'Sobriété énergétique, cuisson maîtrisée et gestion des réchauds',
    iconName: 'Flame',
    ambientBg: 'linear-gradient(145deg, #F5F6F9 0%, #FBF2E3 52%, #F6E6CC 100%)',
    ambientAccentOrb1: 'rgba(232, 163, 61, 0.24)',
    ambientAccentOrb2: 'rgba(20, 39, 78, 0.10)',
    primaryHex: '#C47D1D',
    softBgHex: '#FDF4E4',
    borderHex: '#F0D7AC',
    textHex: '#7A4A0B',
    badgeBgClass: 'bg-[#FDF4E4]',
    badgeTextClass: 'text-[#7A4A0B]',
    ringClass: 'ring-[#E8A33D]/30',
    barBgClass: 'bg-[#E8A33D]',
  },
  {
    id: 'eau',
    label: 'Eau',
    shortLabel: 'Eau',
    subtitle: 'Préservation de la ressource, vaisselle raisonnée et savons doux',
    iconName: 'Droplets',
    ambientBg: 'linear-gradient(145deg, #F5F6F9 0%, #E7EFF7 52%, #D9E6F2 100%)',
    ambientAccentOrb1: 'rgba(34, 78, 128, 0.17)',
    ambientAccentOrb2: 'rgba(169, 192, 166, 0.20)',
    primaryHex: '#255280',
    softBgHex: '#EBF2F9',
    borderHex: '#C2D5E8',
    textHex: '#14274E',
    badgeBgClass: 'bg-[#EBF2F9]',
    badgeTextClass: 'text-[#14274E]',
    ringClass: 'ring-[#255280]/20',
    barBgClass: 'bg-[#255280]',
  },
  {
    id: 'alimentation',
    label: 'Alimentation',
    shortLabel: 'Alimentation',
    subtitle: 'Menus de saison, circuits courts et lutte contre le gaspillage',
    iconName: 'Utensils',
    ambientBg: 'linear-gradient(145deg, #F5F6F9 0%, #EFF3E6 52%, #E3ECDA 100%)',
    ambientAccentOrb1: 'rgba(169, 192, 166, 0.28)',
    ambientAccentOrb2: 'rgba(232, 163, 61, 0.16)',
    primaryHex: '#5E7C4D',
    softBgHex: '#EFF4EA',
    borderHex: '#CBDBC0',
    textHex: '#3B522F',
    badgeBgClass: 'bg-[#EFF4EA]',
    badgeTextClass: 'text-[#3B522F]',
    ringClass: 'ring-[#5E7C4D]/20',
    barBgClass: 'bg-[#5E7C4D]',
  },
  {
    id: 'goodies_matos',
    label: 'Goodies / Matos',
    shortLabel: 'Matos',
    subtitle: 'Achats raisonnés, seconde main, mutualisation et entretien durable',
    iconName: 'Backpack',
    ambientBg: 'linear-gradient(145deg, #F5F6F9 0%, #E8EDF5 52%, #DCE3F0 100%)',
    ambientAccentOrb1: 'rgba(20, 39, 78, 0.14)',
    ambientAccentOrb2: 'rgba(169, 192, 166, 0.18)',
    primaryHex: '#14274E',
    softBgHex: '#EAF0F8',
    borderHex: '#C5D2E6',
    textHex: '#14274E',
    badgeBgClass: 'bg-[#EAF0F8]',
    badgeTextClass: 'text-[#14274E]',
    ringClass: 'ring-[#14274E]/20',
    barBgClass: 'bg-[#14274E]',
  },
  {
    id: 'dechets',
    label: 'Déchets',
    shortLabel: 'Déchets',
    subtitle: 'Réduction à la source, tri sélectif exemplaire et compostage',
    iconName: 'Recycle',
    ambientBg: 'linear-gradient(145deg, #F5F6F9 0%, #E6F0EC 52%, #D7E7E1 100%)',
    ambientAccentOrb1: 'rgba(65, 114, 102, 0.18)',
    ambientAccentOrb2: 'rgba(169, 192, 166, 0.22)',
    primaryHex: '#3D6E64',
    softBgHex: '#E9F2EF',
    borderHex: '#BCD6CE',
    textHex: '#254B43',
    badgeBgClass: 'bg-[#E9F2EF]',
    badgeTextClass: 'text-[#254B43]',
    ringClass: 'ring-[#3D6E64]/20',
    barBgClass: 'bg-[#3D6E64]',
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
