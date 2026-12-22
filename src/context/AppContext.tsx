import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { APP_CONFIG } from '../config'
import { CATALOG_MISSIONS, MODULES } from '../data/missions'
import { dbService } from '../services/db'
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
import {
  AppContext,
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
  report: CdcReport | null
  allCdcReports: CdcWithReport[]
  activeCdcView: CdcView
} {
  if (typeof window === 'undefined') {
    return {
      user: null,
      report: null,
      allCdcReports: [],
      activeCdcView: 'hub',
    }
  }
  dbService.init()
  const existing = dbService.getCurrentUser()
  if (!existing) {
    return {
      user: null,
      report: null,
      allCdcReports: [],
      activeCdcView: 'hub',
    }
  }
  if (existing.role_scout === 'CDC') {
    const cdcReport = dbService.getReport(existing.id)
    return {
      user: existing,
      report: cdcReport,
      allCdcReports: [],
      activeCdcView: cdcReport.status === 'VALIDE' ? 'after_camp' : 'hub',
    }
  }
  if (existing.role_scout === 'QG_ADMIN') {
    return {
      user: existing,
      report: null,
      allCdcReports: dbService.getAllCdcReports(),
      activeCdcView: 'hub',
    }
  }
  return {
    user: existing,
    report: null,
    allCdcReports: [],
    activeCdcView: 'hub',
  }
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const initial = useMemo(() => loadInitialSession(), [])

  const [user, setUser] = useState<User | null>(initial.user)
  const [report, setReport] = useState<CdcReport | null>(initial.report)
  const [allCdcReports, setAllCdcReports] = useState<CdcWithReport[]>(
    initial.allCdcReports,
  )
  const [activeCdcView, setActiveCdcView] = useState<CdcView>(
    initial.activeCdcView,
  )
  const [activeModuleId, setActiveModuleId] = useState<ModuleId | null>(null)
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

  const syncUserState = useCallback((loadedUser: User | null) => {
    setUser(loadedUser)
    if (!loadedUser) {
      setReport(null)
      setActiveCdcView('hub')
      setActiveModuleId(null)
      return
    }
    if (loadedUser.role_scout === 'CDC') {
      const cdcReport = dbService.getReport(loadedUser.id)
      setReport(cdcReport)
      setActiveCdcView(cdcReport.status === 'VALIDE' ? 'after_camp' : 'hub')
      setActiveModuleId(null)
    } else if (loadedUser.role_scout === 'QG_ADMIN') {
      setReport(null)
      setActiveModuleId(null)
      setAllCdcReports(dbService.getAllCdcReports())
    } else {
      setReport(null)
      setActiveModuleId(null)
    }
  }, [])

  // Synchronisation temps réel entre onglets (CDC <-> QG)
  useEffect(() => {
    const onStorage = () => {
      if (user?.role_scout === 'QG_ADMIN') {
        setAllCdcReports(dbService.getAllCdcReports())
      } else if (user?.role_scout === 'CDC') {
        setReport(dbService.getReport(user.id))
      }
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [user])

  const refreshQgData = useCallback(() => {
    setAllCdcReports(dbService.getAllCdcReports())
  }, [])

  const login = useCallback(
    (email: string) => {
      const res = dbService.loginByEmail(email)
      if (res.error || !res.user) {
        return { error: res.error ?? 'Erreur de connexion.' }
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
      role_scout: ScoutRole
      groupeLocal?: string
    }) => {
      const res = dbService.registerUser(input)
      if (res.error || !res.user) {
        return { error: res.error ?? "Erreur lors de l'inscription." }
      }
      syncUserState(res.user)
      return {}
    },
    [syncUserState],
  )

  const logout = useCallback(() => {
    dbService.logout()
    syncUserState(null)
    setSupportGuideOpen(false)
  }, [syncUserState])

  const openModuleSelection = useCallback((moduleId: ModuleId) => {
    setActiveModuleId(moduleId)
    setActiveCdcView('missions')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  const returnToHub = useCallback(() => {
    setActiveModuleId(null)
    setActiveCdcView('hub')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  const goToAfterCamp = useCallback(() => {
    setActiveModuleId(null)
    setActiveCdcView('after_camp')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  const getMissionsForModule = useCallback(
    (moduleId: ModuleId): Mission[] => {
      const base = CATALOG_MISSIONS.filter((m) => m.moduleId === moduleId)
      const custom = (report?.customMissions ?? []).filter(
        (m) => m.moduleId === moduleId,
      )
      return [...base, ...custom]
    },
    [report],
  )

  const validation = useMemo<ValidationSummary>(() => {
    const counts = emptyCounts()
    const selectedIds = report?.selectedMissionIds ?? []
    const allMissionsById = new Map<string, Mission>()
    for (const m of CATALOG_MISSIONS) allMissionsById.set(m.id, m)
    for (const cm of report?.customMissions ?? []) allMissionsById.set(cm.id, cm)

    for (const id of selectedIds) {
      const mission = allMissionsById.get(id)
      if (mission) {
        counts[mission.moduleId] += 1
      }
    }

    const totalSelected = selectedIds.length
    const remaining = Math.max(
      0,
      APP_CONFIG.RULES.TOTAL_REQUIRED_MISSIONS - totalSelected,
    )
    const isExactTotal =
      totalSelected === APP_CONFIG.RULES.TOTAL_REQUIRED_MISSIONS
    const missingModules = MODULES.map((m) => m.id).filter(
      (id) => counts[id] < APP_CONFIG.RULES.MIN_MISSIONS_PER_MODULE,
    )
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
  }, [report])

  const toggleMission = useCallback(
    (missionId: string) => {
      if (!user || user.role_scout !== 'CDC') return
      const res = dbService.toggleMissionSelection(user.id, missionId)
      if (res.limitReached) {
        notify(
          `Limite atteinte : vous devez choisir exactement ${APP_CONFIG.RULES.TOTAL_REQUIRED_MISSIONS} missions. Désélectionnez-en une avant d'en ajouter une autre.`,
          'warning',
        )
        return
      }
      setReport(res.report)
    },
    [user, notify],
  )

  const addCustomMission = useCallback(
    (input: CustomMissionInput) => {
      if (!user || user.role_scout !== 'CDC') return
      const currentCount = report?.selectedMissionIds.length ?? 0
      const willAutoSelect =
        currentCount < APP_CONFIG.RULES.TOTAL_REQUIRED_MISSIONS
      const res = dbService.addCustomMission(user.id, input, willAutoSelect)
      setReport(res.report)
      notify(
        willAutoSelect
          ? `Mission personnalisée « ${res.mission.title} » ajoutée et sélectionnée.`
          : `Mission personnalisée « ${res.mission.title} » ajoutée au module. Désélectionnez une autre mission pour la retenir dans vos 10 missions.`,
        'success',
      )
    },
    [user, report, notify],
  )

  const deleteCustomMission = useCallback(
    (missionId: string) => {
      if (!user || user.role_scout !== 'CDC') return
      const next = dbService.deleteCustomMission(user.id, missionId)
      setReport(next)
      notify('Mission personnalisée supprimée.', 'info')
    },
    [user, notify],
  )

  const submitBeforeCampReport = useCallback(() => {
    if (!user || user.role_scout !== 'CDC') return false
    if (!validation.canSubmit) {
      notify(
        'Sélectionnez exactement 10 missions et au moins 1 mission dans chacun des 6 modules avant de valider.',
        'warning',
      )
      return false
    }
    const submitted = dbService.submitReport(user.id)
    setReport(submitted)
    setActiveModuleId(null)
    setActiveCdcView('after_camp')
    window.scrollTo({ top: 0, behavior: 'smooth' })
    notify(
      'Compte rendu « Avant le camp » validé et transmis au QG EEIF ! Bienvenue dans le suivi « Après le camp ».',
      'success',
    )
    return true
  }, [user, validation.canSubmit, notify])

  const resetToBeforeCamp = useCallback(() => {
    if (!user || user.role_scout !== 'CDC') return
    const reset = dbService.resetReportToBeforeCamp(user.id)
    setReport(reset)
    setActiveModuleId(null)
    setActiveCdcView('hub')
    window.scrollTo({ top: 0, behavior: 'smooth' })
    notify(
      'Formulaire réinitialisé : vous êtes de retour dans la phase « Avant le camp ».',
      'info',
    )
  }, [user, notify])

  const submitProgressProposal = useCallback(
    (
      missionId: string,
      payload: { proposedPercent: number; proofs: ProofFile[]; cdcNote?: string },
    ) => {
      if (!user || user.role_scout !== 'CDC') {
        return { ok: false, error: 'Action réservée aux Chefs de Camp.' }
      }
      const res = dbService.submitMissionProgressProposal(
        user.id,
        missionId,
        payload,
      )
      if (res.error || !res.report) {
        notify(res.error ?? 'Impossible d’envoyer la demande.', 'warning')
        return { ok: false, error: res.error }
      }
      setReport(res.report)
      notify(
        `Proposition d’avancement (${Math.round(payload.proposedPercent)} %) envoyée au QG avec ${payload.proofs.length} justificatif${payload.proofs.length > 1 ? 's' : ''}. Statut : En attente de validation.`,
        'success',
      )
      return { ok: true }
    },
    [user, notify],
  )

  const reviewMissionByQg = useCallback(
    (
      cdcUserId: string,
      missionId: string,
      payload: { validatedPercent: number; qgFeedback?: string },
    ) => {
      if (!user || user.role_scout !== 'QG_ADMIN') return
      dbService.reviewMissionProgressByQg(cdcUserId, missionId, payload)
      setAllCdcReports(dbService.getAllCdcReports())
      notify(
        `Avancement validé par le QG à ${Math.round(payload.validatedPercent)} %.`,
        'success',
      )
    },
    [user, notify],
  )

  const value: AppContextValue = {
    user,
    report,
    allCdcReports,
    activeCdcView,
    activeModuleId,
    supportGuideOpen,
    toastMessage,
    validation,
    getMissionsForModule,
    login,
    register,
    logout,
    openModuleSelection,
    returnToHub,
    goToAfterCamp,
    setSupportGuideOpen,
    toggleMission,
    addCustomMission,
    deleteCustomMission,
    submitBeforeCampReport,
    resetToBeforeCamp,
    submitProgressProposal,
    reviewMissionByQg,
    refreshQgData,
    notify,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}
