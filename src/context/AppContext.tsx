import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { APP_CONFIG } from '../config'
import { CATALOG_MISSIONS, getModulesForBranch } from '../data/missions'
import { dbService, userToEditor } from '../services/db'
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
import {
  AppContext,
  isCampTeamRole,
  type AppContextValue,
  type CdcView,
  type ValidationSummary,
} from './appContextDef'

function emptyCounts(): Record<ModuleId, number> {
  return {
    bois: 0,
    feu_gaz: 0,
    eau: 0,
    alimentation: 0,
    goodies_matos: 0,
    dechets: 0,
  }
}

function loadInitialSession(): {
  user: User | null
  camp: Camp | null
  campMembers: User[]
  allCamps: Camp[]
  report: CampReport | null
  allCampReports: CampWithReport[]
  activeCdcView: CdcView
} {
  if (typeof window === 'undefined') {
    return {
      user: null,
      camp: null,
      campMembers: [],
      allCamps: [],
      report: null,
      allCampReports: [],
      activeCdcView: 'hub',
    }
  }
  dbService.init()
  const allCamps = dbService.getCamps()
  const allCampReports = dbService.getAllCampReports()
  const existing = dbService.getCurrentUser()
  if (!existing) {
    return {
      user: null,
      camp: null,
      campMembers: [],
      allCamps,
      report: null,
      allCampReports,
      activeCdcView: 'hub',
    }
  }
  if (isCampTeamRole(existing.role_scout) && existing.campId) {
    const camp = dbService.getCampById(existing.campId)
    const campMembers = dbService.getCampMembers(existing.campId)
    const campReport = dbService.getCampReport(existing.campId)
    return {
      user: existing,
      camp,
      campMembers,
      allCamps,
      report: campReport,
      allCampReports,
      activeCdcView: campReport.status === 'VALIDE' ? 'after_camp' : 'hub',
    }
  }
  return {
    user: existing,
    camp: null,
    campMembers: [],
    allCamps,
    report: null,
    allCampReports,
    activeCdcView: 'hub',
  }
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const initial = useMemo(() => loadInitialSession(), [])

  const [user, setUser] = useState<User | null>(initial.user)
  const [camp, setCamp] = useState<Camp | null>(initial.camp)
  const [campMembers, setCampMembers] = useState<User[]>(initial.campMembers)
  const [allCamps, setAllCamps] = useState<Camp[]>(initial.allCamps)
  const [report, setReport] = useState<CampReport | null>(initial.report)
  const [allCampReports, setAllCampReports] = useState<CampWithReport[]>(
    initial.allCampReports,
  )
  const [activeCdcView, setActiveCdcView] = useState<CdcView>(
    initial.activeCdcView,
  )
  const [activeModuleId, setActiveModuleId] = useState<ModuleId | null>(null)
  const [showLeaderboard, setShowLeaderboard] = useState(false)
  const [supportGuideOpen, setSupportGuideOpen] = useState(false)
  const [toastMessage, setToastMessage] = useState<{
    id: number
    text: string
    tone: 'info' | 'warning' | 'success'
  } | null>(null)

  const notify = useCallback(
    (text: string, tone: 'info' | 'warning' | 'success' = 'info') => {
      setToastMessage({ id: Date.now(), text, tone })
    },
    [],
  )

  useEffect(() => {
    if (!toastMessage) return
    const timer = window.setTimeout(() => {
      setToastMessage((prev) => (prev?.id === toastMessage.id ? null : prev))
    }, 3800)
    return () => window.clearTimeout(timer)
  }, [toastMessage])

  const syncAllCampSnapshots = useCallback(() => {
    setAllCamps(dbService.getCamps())
    setAllCampReports(dbService.getAllCampReports())
  }, [])

  const syncUserState = useCallback(
    (loadedUser: User | null) => {
      setUser(loadedUser)
      setShowLeaderboard(false)
      syncAllCampSnapshots()

      if (!loadedUser) {
        setCamp(null)
        setCampMembers([])
        setReport(null)
        setActiveCdcView('hub')
        setActiveModuleId(null)
        return
      }
      if (isCampTeamRole(loadedUser.role_scout) && loadedUser.campId) {
        const loadedCamp = dbService.getCampById(loadedUser.campId)
        const members = dbService.getCampMembers(loadedUser.campId)
        const campReport = dbService.getCampReport(loadedUser.campId)
        setCamp(loadedCamp)
        setCampMembers(members)
        setReport(campReport)
        setActiveCdcView(campReport.status === 'VALIDE' ? 'after_camp' : 'hub')
        setActiveModuleId(null)
      } else {
        setCamp(null)
        setCampMembers([])
        setReport(null)
        setActiveModuleId(null)
      }
    },
    [syncAllCampSnapshots],
  )

  // Synchronisation temps réel entre onglets (Animateur A <-> Animateur B <-> QG)
  useEffect(() => {
    const onStorage = () => {
      syncAllCampSnapshots()
      if (isCampTeamRole(user?.role_scout) && user?.campId) {
        const updatedReport = dbService.getCampReport(user.campId)
        setReport(updatedReport)
        setCampMembers(dbService.getCampMembers(user.campId))
        if (updatedReport.status === 'VALIDE') {
          setActiveCdcView('after_camp')
        }
      }
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [user, syncAllCampSnapshots])

  const refreshQgData = useCallback(() => {
    syncAllCampSnapshots()
  }, [syncAllCampSnapshots])

  const getNextCampCode = useCallback((branch: CampBranch) => {
    return dbService.getNextCampCode(branch)
  }, [])

  const login = useCallback(
    (identifier: string) => {
      const res = dbService.loginWithPasseportEi(identifier)
      if (res.error || !res.user) {
        return { error: res.error ?? 'Erreur de connexion Passeport EI.' }
      }
      syncUserState(res.user)
      return {}
    },
    [syncUserState],
  )

  const register = useCallback(
    (input: {
      prenom: string
      nom: string
      email: string
      passeportEiId?: string
      role_scout: ScoutRole
      campMode?: 'existing' | 'new'
      campId?: string
      newCampBranch?: CampBranch
      groupeLocal?: string
    }) => {
      const res = dbService.registerUser(input)
      if (res.error || !res.user) {
        return { error: res.error ?? "Erreur lors de l'inscription." }
      }
      syncUserState(res.user)
      if (res.camp && input.campMode === 'new') {
        notify(
          `Camp ${res.camp.code} créé et relié à votre compte Passeport EI !`,
          'success',
        )
      }
      return {}
    },
    [syncUserState, notify],
  )

  const logout = useCallback(() => {
    dbService.logout()
    syncUserState(null)
    setSupportGuideOpen(false)
  }, [syncUserState])

  const openModuleSelection = useCallback(
    (moduleId: ModuleId) => {
      const safeModuleId =
        camp?.branch === 'BC' && moduleId === 'feu_gaz' ? 'bois' : moduleId
      setShowLeaderboard(false)
      setActiveModuleId(safeModuleId)
      setActiveCdcView('missions')
      window.scrollTo({ top: 0, behavior: 'smooth' })
    },
    [camp],
  )

  const returnToHub = useCallback(() => {
    setShowLeaderboard(false)
    setActiveModuleId(null)
    setActiveCdcView('hub')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  const goToAfterCamp = useCallback(() => {
    setShowLeaderboard(false)
    setActiveModuleId(null)
    setActiveCdcView('after_camp')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  const openLeaderboard = useCallback(() => {
    syncAllCampSnapshots()
    setShowLeaderboard(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [syncAllCampSnapshots])

  const closeLeaderboard = useCallback(() => {
    setShowLeaderboard(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  const getMissionsForModule = useCallback(
    (moduleId: ModuleId): Mission[] => {
      if (camp?.branch === 'BC' && moduleId === 'feu_gaz') {
        return []
      }
      const base = CATALOG_MISSIONS.filter((m) => m.moduleId === moduleId)
      const custom = (report?.customMissions ?? []).filter(
        (m) => m.moduleId === moduleId,
      )
      return [...base, ...custom]
    },
    [report, camp],
  )

  const validation = useMemo<ValidationSummary>(() => {
    const counts = emptyCounts()
    const allowedModules = getModulesForBranch(camp?.branch)
    const allowedModuleIds = new Set(allowedModules.map((m) => m.id))
    const selectedIds = report?.selectedMissionIds ?? []
    const allMissionsById = new Map<string, Mission>()
    for (const m of CATALOG_MISSIONS) allMissionsById.set(m.id, m)
    for (const cm of report?.customMissions ?? []) allMissionsById.set(cm.id, cm)

    let validSelectedCount = 0
    for (const id of selectedIds) {
      const mission = allMissionsById.get(id)
      if (mission && allowedModuleIds.has(mission.moduleId)) {
        counts[mission.moduleId] += 1
        validSelectedCount += 1
      }
    }

    const totalSelected = validSelectedCount
    const remaining = Math.max(
      0,
      APP_CONFIG.RULES.TOTAL_REQUIRED_MISSIONS - totalSelected,
    )
    const isExactTotal =
      totalSelected === APP_CONFIG.RULES.TOTAL_REQUIRED_MISSIONS
    const missingModules = allowedModules
      .map((m) => m.id)
      .filter((id) => counts[id] < APP_CONFIG.RULES.MIN_MISSIONS_PER_MODULE)
    const allModulesSatisfied = missingModules.length === 0
    const canSubmit = isExactTotal && allModulesSatisfied

    return {
      totalSelected,
      remaining,
      isExactTotal,
      countsByModule: counts,
      missingModules,
      allModulesSatisfied,
      canSubmit,
    }
  }, [report, camp])

  const toggleMission = useCallback(
    (missionId: string) => {
      if (!user || !isCampTeamRole(user.role_scout) || !user.campId) return
      if (camp?.branch === 'BC') {
        const mission =
          CATALOG_MISSIONS.find((m) => m.id === missionId) ??
          report?.customMissions.find((m) => m.id === missionId)
        if (mission?.moduleId === 'feu_gaz') return
      }
      const res = dbService.toggleMissionSelection(
        user.campId,
        missionId,
        userToEditor(user),
      )
      if (res.limitReached) {
        notify(
          `Limite atteinte : le camp doit choisir exactement ${APP_CONFIG.RULES.TOTAL_REQUIRED_MISSIONS} missions. Désélectionnez-en une avant d'en ajouter une autre.`,
          'warning',
        )
        return
      }
      setReport(res.report)
      syncAllCampSnapshots()
    },
    [user, camp, report, notify, syncAllCampSnapshots],
  )

  const addCustomMission = useCallback(
    (input: CustomMissionInput) => {
      if (!user || !isCampTeamRole(user.role_scout) || !user.campId) return
      if (camp?.branch === 'BC' && input.moduleId === 'feu_gaz') return
      const currentCount = report?.selectedMissionIds.length ?? 0
      const willAutoSelect =
        currentCount < APP_CONFIG.RULES.TOTAL_REQUIRED_MISSIONS
      const res = dbService.addCustomMission(
        user.campId,
        input,
        userToEditor(user),
        willAutoSelect,
      )
      setReport(res.report)
      syncAllCampSnapshots()
      notify(
        willAutoSelect
          ? `Mission personnalisée « ${res.mission.title} » ajoutée pour ${camp?.code ?? 'le camp'} et sauvegardée pour toute l’équipe.`
          : `Mission personnalisée « ${res.mission.title} » ajoutée au module. Désélectionnez une autre mission pour la retenir dans les 10 missions.`,
        'success',
      )
    },
    [user, report, camp, notify, syncAllCampSnapshots],
  )

  const deleteCustomMission = useCallback(
    (missionId: string) => {
      if (!user || !isCampTeamRole(user.role_scout) || !user.campId) return
      const next = dbService.deleteCustomMission(
        user.campId,
        missionId,
        userToEditor(user),
      )
      setReport(next)
      syncAllCampSnapshots()
      notify('Mission personnalisée supprimée pour le camp.', 'info')
    },
    [user, notify, syncAllCampSnapshots],
  )

  const submitBeforeCampReport = useCallback(() => {
    if (!user || !isCampTeamRole(user.role_scout) || !user.campId) return false
    const moduleCount = getModulesForBranch(camp?.branch).length
    if (!validation.canSubmit) {
      notify(
        `Sélectionnez exactement 10 missions et au moins 1 mission dans chacun des ${moduleCount} modules avant de valider.`,
        'warning',
      )
      return false
    }
    const submitted = dbService.submitCampReport(
      user.campId,
      userToEditor(user),
    )
    setReport(submitted)
    syncAllCampSnapshots()
    setActiveModuleId(null)
    setActiveCdcView('after_camp')
    window.scrollTo({ top: 0, behavior: 'smooth' })
    notify(
      `Compte rendu du camp ${camp?.code ?? ''} validé et transmis au QG EEIF ! Tous les animateurs du camp ont accès au suivi « Après le camp ».`,
      'success',
    )
    return true
  }, [user, camp, validation.canSubmit, notify, syncAllCampSnapshots])

  const resetToBeforeCamp = useCallback(() => {
    if (!user || !isCampTeamRole(user.role_scout) || !user.campId) return
    const reset = dbService.resetReportToBeforeCamp(
      user.campId,
      userToEditor(user),
    )
    setReport(reset)
    syncAllCampSnapshots()
    setActiveModuleId(null)
    setActiveCdcView('hub')
    window.scrollTo({ top: 0, behavior: 'smooth' })
    notify(
      `Formulaire du camp ${camp?.code ?? ''} réinitialisé : toute l’équipe revient dans la phase « Avant le camp ».`,
      'info',
    )
  }, [user, camp, notify, syncAllCampSnapshots])

  const submitProgressProposal = useCallback(
    (
      missionId: string,
      payload: { proposedPercent: number; proofs: ProofFile[]; cdcNote?: string },
    ) => {
      if (!user || !isCampTeamRole(user.role_scout) || !user.campId) {
        return { ok: false, error: 'Action réservée à l’équipe du camp.' }
      }
      const res = dbService.submitMissionProgressProposal(
        user.campId,
        missionId,
        payload,
        userToEditor(user),
      )
      if (res.error || !res.report) {
        notify(res.error ?? 'Impossible d’envoyer la demande.', 'warning')
        return { ok: false, error: res.error }
      }
      setReport(res.report)
      syncAllCampSnapshots()
      notify(
        `Proposition (${Math.round(payload.proposedPercent)} %) envoyée au QG pour ${camp?.code ?? 'le camp'} avec ${payload.proofs.length} justificatif${payload.proofs.length > 1 ? 's' : ''}.`,
        'success',
      )
      return { ok: true }
    },
    [user, camp, notify, syncAllCampSnapshots],
  )

  const reviewMissionByQg = useCallback(
    (
      campId: string,
      missionId: string,
      payload: { validatedPercent: number; qgFeedback?: string },
    ) => {
      if (!user || user.role_scout !== 'QG_ADMIN') return
      dbService.reviewMissionProgressByQg(campId, missionId, payload)
      syncAllCampSnapshots()
      notify(
        `Avancement validé par le QG à ${Math.round(payload.validatedPercent)} %.`,
        'success',
      )
    },
    [user, notify, syncAllCampSnapshots],
  )

  const toggleCampEcoLabel = useCallback(
    (campId: string) => {
      if (!user || user.role_scout !== 'QG_ADMIN') return
      const targetCamp = dbService.getCampById(campId)
      const updated = dbService.toggleCampEcoLabel(campId)
      syncAllCampSnapshots()
      notify(
        updated.ecoLabeled
          ? `Camp ${targetCamp?.code ?? ''} labélisé Éco par le QG (gagnant ${targetCamp?.branch ?? ''}) ! Tous ses animateurs reçoivent l’écusson Routard ${updated.ecoLabelYear ?? 2026}.`
          : `Label Éco QG retiré pour le camp ${targetCamp?.code ?? ''}.`,
        updated.ecoLabeled ? 'success' : 'info',
      )
    },
    [user, notify, syncAllCampSnapshots],
  )

  const value: AppContextValue = {
    user,
    camp,
    campMembers,
    allCamps,
    report,
    allCampReports,
    activeCdcView,
    activeModuleId,
    showLeaderboard,
    supportGuideOpen,
    toastMessage,
    validation,
    getMissionsForModule,
    getNextCampCode,
    login,
    register,
    logout,
    openModuleSelection,
    returnToHub,
    goToAfterCamp,
    openLeaderboard,
    closeLeaderboard,
    setSupportGuideOpen,
    toggleMission,
    addCustomMission,
    deleteCustomMission,
    submitBeforeCampReport,
    resetToBeforeCamp,
    submitProgressProposal,
    reviewMissionByQg,
    toggleCampEcoLabel,
    refreshQgData,
    notify,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}
