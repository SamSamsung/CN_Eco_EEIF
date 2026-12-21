export type ScoutRole = 'CDC' | 'QG_ADMIN' | 'AUTRE'

export type ModuleId =
  | 'bois'
  | 'feu_gaz'
  | 'eau'
  | 'alimentation'
  | 'goodies_matos'
  | 'dechets'

export type ReportStatus = 'EN_COURS' | 'VALIDE'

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

export interface MissionProgressMap {
  [missionId: string]: number // 0 to 100
}

export interface CdcReport {
  userId: string
  status: ReportStatus
  selectedMissionIds: string[]
  customMissions: Mission[]
  progress: MissionProgressMap
  submittedAt?: string
  updatedAt: string
}

export interface CdcWithReport {
  user: User
  report: CdcReport
  resolvedMissions: Mission[]
  overallProgress: number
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
