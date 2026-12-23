export type ScoutRole = 'CDC' | 'QG_ADMIN' | 'AUTRE'

export type ModuleId =
  | 'bois'
  | 'feu_gaz'
  | 'eau'
  | 'alimentation'
  | 'goodies_matos'
  | 'dechets'

export type ReportStatus = 'EN_COURS' | 'VALIDE'

export type ValidationStatus = 'NON_DEMARREE' | 'EN_ATTENTE' | 'VALIDEE'

export interface User {
  id: string
  prenom: string
  nom: string
  email: string
  role_scout: ScoutRole
  groupeLocal?: string
  createdAt: string
}

export interface Mission {
  id: string
  moduleId: ModuleId
  title: string
  description: string
  isCustom?: boolean
  createdByUserId?: string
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
  /** Pourcentage proposé par le CDC lors de son dernier envoi */
  proposedPercent?: number
  /** Statut de validation visible côté CDC et côté QG */
  validationStatus: ValidationStatus
  /** Photos prises ou fichiers uploadés comme justificatifs */
  proofs: ProofFile[]
  /** Commentaire facultatif du CDC */
  cdcNote?: string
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

export interface CdcReport {
  userId: string
  status: ReportStatus
  selectedMissionIds: string[]
  customMissions: Mission[]
  /** Pourcentages validés (miroir de missionReviews[id].validatedPercent) */
  progress: MissionProgressMap
  /** Suivi détaillé avec preuves photo/fichiers et validation QG */
  missionReviews: MissionReviewsMap
  submittedAt?: string
  updatedAt: string
}

export interface CdcWithReport {
  user: User
  report: CdcReport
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
