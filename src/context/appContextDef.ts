import { createContext, useContext } from 'react'
import type {
  Camp,
  CampBranch,
  CampReport,
  CampWithReport,
  CustomMissionInput,
  Mission,
  ModuleId,
  ProofFile,
  ScoutRole,
  User,
} from '../types'

export type CdcView = 'hub' | 'missions' | 'after_camp'

export interface ValidationSummary {
  totalSelected: number
  remaining: number
  isExactTotal: boolean
  countsByModule: Record<ModuleId, number>
  missingModules: ModuleId[]
  allModulesSatisfied: boolean
  canSubmit: boolean
}

export interface AppContextValue {
  user: User | null
  camp: Camp | null
  campMembers: User[]
  allCamps: Camp[]
  report: CampReport | null
  allCampReports: CampWithReport[]
  activeCdcView: CdcView
  activeModuleId: ModuleId | null
  showLeaderboard: boolean
  supportGuideOpen: boolean
  toastMessage: { id: number; text: string; tone: 'info' | 'warning' | 'success' } | null
  validation: ValidationSummary
  getMissionsForModule: (moduleId: ModuleId) => Mission[]
  getNextCampCode: (branch: CampBranch) => string
  login: (identifier: string) => { error?: string }
  register: (input: {
    prenom: string
    nom: string
    email: string
    passeportEiId?: string
    role_scout: ScoutRole
    campMode?: 'existing' | 'new'
    campId?: string
    newCampBranch?: CampBranch
    groupeLocal?: string
  }) => { error?: string }
  logout: () => void
  openModuleSelection: (moduleId: ModuleId) => void
  returnToHub: () => void
  goToAfterCamp: () => void
  openLeaderboard: () => void
  closeLeaderboard: () => void
  setSupportGuideOpen: (open: boolean) => void
  toggleMission: (missionId: string) => void
  addCustomMission: (input: CustomMissionInput) => void
  deleteCustomMission: (missionId: string) => void
  submitBeforeCampReport: () => boolean
  resetToBeforeCamp: () => void
  submitProgressProposal: (
    missionId: string,
    payload: { proposedPercent: number; proofs: ProofFile[]; cdcNote?: string },
  ) => { ok: boolean; error?: string }
  reviewMissionByQg: (
    campId: string,
    missionId: string,
    payload: { validatedPercent: number; qgFeedback?: string },
  ) => void
  toggleCampEcoLabel: (campId: string) => void
  refreshQgData: () => void
  notify: (text: string, tone?: 'info' | 'warning' | 'success') => void
}

export function isCampTeamRole(role?: ScoutRole): boolean {
  return role === 'CDC' || role === 'ANIMATEUR'
}

export const AppContext = createContext<AppContextValue | null>(null)

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used inside AppProvider')
  return ctx
}
