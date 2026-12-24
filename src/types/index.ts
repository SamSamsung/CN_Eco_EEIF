export type ScoutRole = 'CDC' | 'ANIMATEUR' | 'QG_ADMIN' | 'AUTRE'

export type CampBranch = 'BC' | 'BM'

export type ModuleId =
  | 'bois'
  | 'feu_gaz'
  | 'eau'
  | 'alimentation'
  | 'goodies_matos'
  | 'dechets'

export type ReportStatus = 'EN_COURS' | 'VALIDE'

export type ValidationStatus = 'NON_DEMARREE' | 'EN_ATTENTE' | 'VALIDEE'

export interface Camp {
  id: string
  /** Branche EEIF : BC (Branche Cadette) ou BM (Branche Moyenne) */
  branch: CampBranch
  /** Numéro incrémental du camp selon le nombre de camps de cette branche */
  number: number
  /** Nom normalisé du camp : ex. "BC 1", "BM 2" */
  code: string
  groupeLocal?: string
  createdAt: string
}

export interface User {
  id: string
  prenom: string
  nom: string
  email: string
  /** Identifiant Passeport EI (ex. EI-2026-1042) */
  passeportEiId: string
  role_scout: ScoutRole
  /** Camp auquel le compte (CDC ou Animateur) est relié */
  campId?: string
  groupeLocal?: string
  createdAt: string
}

export interface Mission {
  id: string
  moduleId: ModuleId
  title: string
  description: string
  /** Photo d'exemple terrain optionnelle (extraite de la documentation QG) */
  referenceImage?: string
  /** Légende affichée dans l'aperçu photo de référence */
  referenceCaption?: string
  isCustom?: boolean
  createdByUserId?: string
  createdByName?: string
}

export interface CustomMissionInput {
  moduleId: ModuleId
  title: string
  description: string
}

export interface ProofFile {
  id: string
  name: string
  mimeType: string
  size: number
  /** Data URL (image compressée, petite vidéo ou document) pour aperçu direct */
  dataUrl: string
  /** Vignette (poster frame) extraite automatiquement pour les vidéos */
  thumbnailUrl?: string
  uploadedAt: string
}

export interface MissionProgressEntry {
  /** Pourcentage officiel validé par le QG (0 à 100) */
  validatedPercent: number
  /** Pourcentage proposé par l'équipe du camp lors du dernier envoi */
  proposedPercent?: number
  /** Statut de validation visible côté équipe camp et côté QG */
  validationStatus: ValidationStatus
  /** Photos prises, vidéos ou fichiers uploadés comme justificatifs */
  proofs: ProofFile[]
  /** Commentaire facultatif du CDC / de l'animateur */
  cdcNote?: string
  /** Nom du membre du camp ayant soumis cette preuve */
  submittedByName?: string
  /** Retour / justification facultative du QG */
  qgFeedback?: string
  submittedAt?: string
  reviewedAt?: string
}

export interface MissionProgressMap {
  [missionId: string]: number // 0 to 100 (miroir du pourcentage validé par le QG)
}

export interface MissionReviewsMap {
  [missionId: string]: MissionProgressEntry
}

export interface EditorAttribution {
  userId: string
  fullName: string
  role: ScoutRole
}

/**
 * Dossier CN Eco partagé au niveau d'un Camp (`campId`).
 * Tous les CDC et Animateurs reliés au camp lisent et modifient le même dossier.
 */
export interface CampReport {
  campId: string
  status: ReportStatus
  selectedMissionIds: string[]
  customMissions: Mission[]
  /** Pourcentages validés (miroir de missionReviews[id].validatedPercent) */
  progress: MissionProgressMap
  /** Suivi détaillé avec preuves photo/vidéo/fichiers et validation QG */
  missionReviews: MissionReviewsMap
  /** Label officiel "Camp Labélisé Éco" attribué par le QG au gagnant */
  ecoLabeled?: boolean
  ecoLabeledAt?: string
  ecoLabelYear?: number
  lastEditedBy?: EditorAttribution
  submittedBy?: EditorAttribution
  submittedAt?: string
  updatedAt: string
}

export interface CampWithReport {
  camp: Camp
  members: User[]
  cdc?: User
  report: CampReport
  resolvedMissions: Mission[]
  overallProgress: number
  pendingReviewsCount: number
}

export interface ModuleTheme {
  id: ModuleId
  label: string
  shortLabel: string
  subtitle: string
  iconName: 'Trees' | 'Flame' | 'Droplets' | 'Utensils' | 'Backpack' | 'Recycle'
  /** Ambient background colors for slow immersive transitions */
  ambientBg: string
  ambientAccentOrb1: string
  ambientAccentOrb2: string
  /** Primary & accent hex colors */
  primaryHex: string
  softBgHex: string
  borderHex: string
  textHex: string
  badgeBgClass: string
  badgeTextClass: string
  ringClass: string
  barBgClass: string
}
