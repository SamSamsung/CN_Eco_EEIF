import { createContext, useContext } from 'react'
import type {
  CdcReport,
  CdcWithReport,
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
  report: CdcReport | null
  allCdcReports: CdcWithReport[]
  activeCdcView: CdcView
  activeModuleId: ModuleId | null
  supportGuideOpen: boolean
  toastMessage: { id: number; text: string; tone: 'info' | 'warning' | 'success' } | null
  validation: ValidationSummary
  getMissionsForModule: (moduleId: ModuleId) => Mission[]
  login: (email: string) => { error?: string }
  register: (input: {
    prenom: string
    nom: string
    email: string
    role_scout: ScoutRole
    groupeLocal?: string
  }) => { error?: string }
  logout: () => void
  openModuleSelection: (moduleId: ModuleId) => void
  returnToHub: () => void
  goToAfterCamp: () => void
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
    cdcUserId: string,
    missionId: string,
    payload: { validatedPercent: number; qgFeedback?: string },
  ) => void
  refreshQgData: () => void
  notify: (text: string, tone?: 'info' | 'warning' | 'success') => void
}

export const AppContext = createContext<AppContextValue | null>(null)

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used inside AppProvider')
  return ctx
}
