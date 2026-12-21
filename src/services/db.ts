import { APP_CONFIG } from '../config'
import { CATALOG_MISSIONS } from '../data/missions'
import type {
  CdcReport,
  CdcWithReport,
  CustomMissionInput,
  Mission,
  ScoutRole,
  User,
} from '../types'

/**
 * Couche d'abstraction de persistance (`services/db.ts`).
 *
 * Actuellement adossée à `localStorage` pour le prototype, cette interface
 * asynchrone/synchrone claire est prête à être branchée sur Supabase, Firebase
 * ou une API REST sans modifier les composants UI.
 */

const STORAGE_KEYS = {
  USERS: 'cn_eco_eeif_users_v1',
  REPORTS: 'cn_eco_eeif_reports_v1',
  SESSION_USER_ID: 'cn_eco_eeif_session_user_v1',
  SEEDED: 'cn_eco_eeif_seeded_v1',
} as const

export interface DemoAccountInfo {
  id: string
  label: string
  roleBadge: string
  email: string
  passwordHint: string
  role: ScoutRole
  description: string
  phase?: 'avant' | 'apres'
}

export const DEMO_ACCOUNTS: DemoAccountInfo[] = [
  {
    id: 'cdc-avant',
    label: 'Sarah Cohen',
    roleBadge: 'CDC · Avant',
    email: 'sarah.cohen@eeif.org',
    passwordHint: 'demo-cdc',
    role: 'CDC',
    phase: 'avant',
    description: 'Hub Avant le camp — sélection des 10 missions',
  },
  {
    id: 'cdc-apres',
    label: 'Noam Lévy',
    roleBadge: 'CDC · Après',
    email: 'noam.levy@eeif.org',
    passwordHint: 'demo-cdc-apres',
    role: 'CDC',
    phase: 'apres',
    description: 'Déjà validé — suivi terrain & jauges Après le camp',
  },
  {
    id: 'qg-admin',
    label: 'Admin QG EEIF',
    roleBadge: 'QG_ADMIN',
    email: 'qg.admin@eeif.org',
    passwordHint: 'demo-qg',
    role: 'QG_ADMIN',
    description: 'Vue nationale QG, suivi des CDC & exports',
  },
]

const SEED_USERS: User[] = [
  {
    id: 'user-cdc-sarah',
    prenom: 'Sarah',
    nom: 'Cohen',
    email: 'sarah.cohen@eeif.org',
    role_scout: 'CDC',
    groupeLocal: 'GL Robert Gamzon — Paris',
    createdAt: '2026-05-10T09:00:00.000Z',
  },
  {
    id: 'user-qg-admin',
    prenom: 'Admin',
    nom: 'QG EEIF',
    email: 'qg.admin@eeif.org',
    role_scout: 'QG_ADMIN',
    groupeLocal: 'Centre National — 27 av. de Ségur',
    createdAt: '2026-05-01T08:00:00.000Z',
  },
  {
    id: 'user-cdc-noam',
    prenom: 'Noam',
    nom: 'Lévy',
    email: 'noam.levy@eeif.org',
    role_scout: 'CDC',
    groupeLocal: 'GL Marianne Cohn — Lyon',
    createdAt: '2026-05-12T14:30:00.000Z',
  },
  {
    id: 'user-cdc-lea',
    prenom: 'Léa',
    nom: 'Benhamou',
    email: 'lea.benhamou@eeif.org',
    role_scout: 'CDC',
    groupeLocal: 'GL Edmond Fleg — Marseille',
    createdAt: '2026-05-15T11:15:00.000Z',
  },
]

const SEED_REPORTS: Record<string, CdcReport> = {
  'user-cdc-sarah': {
    userId: 'user-cdc-sarah',
    status: 'EN_COURS',
    selectedMissionIds: [],
    customMissions: [],
    progress: {},
    updatedAt: '2026-05-18T10:00:00.000Z',
  },
  'user-cdc-noam': {
    userId: 'user-cdc-noam',
    status: 'VALIDE',
    selectedMissionIds: [
      'bois-eco-visu',
      'bois-methodes-construction',
      'bois-nique-veillee-finale',
      'feu-couvercles-cuisson',
      'eau-savons-biodegradables',
      'eau-vaisselle-trois-bacs',
      'alim-repas-vegetariens',
      'matos-inventaire-reemploi',
      'dechets-compost-camp',
      'custom-noam-1',
    ],
    customMissions: [
      {
        id: 'custom-noam-1',
        moduleId: 'dechets',
        title: 'Brigade Verte tournante par équipe',
        description:
          'Chaque jour, une équipe différente vérifie la station de tri, le compost et anime un quiz éco de 5 minutes après le repas.',
        isCustom: true,
        createdByUserId: 'user-cdc-noam',
      },
    ],
    progress: {
      'bois-eco-visu': 100,
      'bois-methodes-construction': 75,
      'bois-nique-veillee-finale': 50,
      'feu-couvercles-cuisson': 100,
      'eau-savons-biodegradables': 100,
      'eau-vaisselle-trois-bacs': 75,
      'alim-repas-vegetariens': 80,
      'matos-inventaire-reemploi': 100,
      'dechets-compost-camp': 60,
      'custom-noam-1': 90,
    },
    submittedAt: '2026-06-02T16:45:00.000Z',
    updatedAt: '2026-07-18T19:20:00.000Z',
  },
  'user-cdc-lea': {
    userId: 'user-cdc-lea',
    status: 'EN_COURS',
    selectedMissionIds: [
      'bois-local',
      'bois-auto-recyclage',
      'feu-bois-mort-ramassage',
      'eau-gourdes-zero-bouteille',
      'alim-circuits-courts-saison',
      'matos-vaisselle-durable',
    ],
    customMissions: [],
    progress: {},
    updatedAt: '2026-06-05T09:10:00.000Z',
  },
}

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key)
    if (!raw) return fallback
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

function writeJson<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Fallback silencieux si localStorage indisponible
  }
}

function ensureSeeded(): void {
  if (typeof window === 'undefined') return
  const alreadySeeded = window.localStorage.getItem(STORAGE_KEYS.SEEDED)
  if (!alreadySeeded) {
    writeJson(STORAGE_KEYS.USERS, SEED_USERS)
    writeJson(STORAGE_KEYS.REPORTS, SEED_REPORTS)
    window.localStorage.setItem(STORAGE_KEYS.SEEDED, 'true')
  }
}

function createEmptyReport(userId: string): CdcReport {
  return {
    userId,
    status: 'EN_COURS',
    selectedMissionIds: [],
    customMissions: [],
    progress: {},
    updatedAt: new Date().toISOString(),
  }
}

export function resolveReportMissions(report: CdcReport): Mission[] {
  const allById = new Map<string, Mission>()
  for (const m of CATALOG_MISSIONS) {
    allById.set(m.id, m)
  }
  for (const cm of report.customMissions) {
    allById.set(cm.id, cm)
  }
  return report.selectedMissionIds
    .map((id) => allById.get(id))
    .filter((m): m is Mission => Boolean(m))
}

export function calculateOverallProgress(report: CdcReport): number {
  if (report.selectedMissionIds.length === 0) return 0
  const total = report.selectedMissionIds.reduce((sum, id) => {
    const val = report.progress[id] ?? 0
    return sum + Math.max(0, Math.min(100, val))
  }, 0)
  return Math.round(total / report.selectedMissionIds.length)
}

export const dbService = {
  init(): void {
    ensureSeeded()
  },

  getUsers(): User[] {
    ensureSeeded()
    return readJson<User[]>(STORAGE_KEYS.USERS, SEED_USERS)
  },

  getCurrentUser(): User | null {
    ensureSeeded()
    const userId = window.localStorage.getItem(STORAGE_KEYS.SESSION_USER_ID)
    if (!userId) return null
    return this.getUsers().find((u) => u.id === userId) ?? null
  },

  loginByEmail(email: string): { user?: User; error?: string } {
    ensureSeeded()
    const normalized = email.trim().toLowerCase()
    const user = this.getUsers().find(
      (u) => u.email.trim().toLowerCase() === normalized,
    )
    if (!user) {
      return {
        error:
          'Aucun compte trouvé avec cette adresse email. Utilisez un compte de démonstration ou créez un compte.',
      }
    }
    window.localStorage.setItem(STORAGE_KEYS.SESSION_USER_ID, user.id)
    return { user }
  },

  registerUser(input: {
    prenom: string
    nom: string
    email: string
    role_scout: ScoutRole
    groupeLocal?: string
  }): { user?: User; error?: string } {
    ensureSeeded()
    const normalizedEmail = input.email.trim().toLowerCase()
    const users = this.getUsers()
    if (users.some((u) => u.email.trim().toLowerCase() === normalizedEmail)) {
      return {
        error: 'Un compte existe déjà avec cette adresse email. Essayez de vous connecter.',
      }
    }

    const newUser: User = {
      id: `user-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      prenom: input.prenom.trim(),
      nom: input.nom.trim(),
      email: normalizedEmail,
      role_scout: input.role_scout,
      groupeLocal: input.groupeLocal?.trim() || undefined,
      createdAt: new Date().toISOString(),
    }

    const updatedUsers = [...users, newUser]
    writeJson(STORAGE_KEYS.USERS, updatedUsers)

    if (newUser.role_scout === 'CDC') {
      const reports = readJson<Record<string, CdcReport>>(
        STORAGE_KEYS.REPORTS,
        SEED_REPORTS,
      )
      reports[newUser.id] = createEmptyReport(newUser.id)
      writeJson(STORAGE_KEYS.REPORTS, reports)
    }

    window.localStorage.setItem(STORAGE_KEYS.SESSION_USER_ID, newUser.id)
    return { user: newUser }
  },

  logout(): void {
    window.localStorage.removeItem(STORAGE_KEYS.SESSION_USER_ID)
  },

  getReport(userId: string): CdcReport {
    ensureSeeded()
    const reports = readJson<Record<string, CdcReport>>(
      STORAGE_KEYS.REPORTS,
      SEED_REPORTS,
    )
    if (!reports[userId]) {
      const empty = createEmptyReport(userId)
      reports[userId] = empty
      writeJson(STORAGE_KEYS.REPORTS, reports)
      return empty
    }
    return reports[userId]
  },

  saveReport(report: CdcReport): CdcReport {
    ensureSeeded()
    const reports = readJson<Record<string, CdcReport>>(
      STORAGE_KEYS.REPORTS,
      SEED_REPORTS,
    )
    const nextReport: CdcReport = {
      ...report,
      updatedAt: new Date().toISOString(),
    }
    reports[report.userId] = nextReport
    writeJson(STORAGE_KEYS.REPORTS, reports)
    return nextReport
  },

  toggleMissionSelection(
    userId: string,
    missionId: string,
  ): { report: CdcReport; limitReached?: boolean } {
    const report = this.getReport(userId)
    if (report.status === 'VALIDE') {
      return { report }
    }

    const exists = report.selectedMissionIds.includes(missionId)
    if (exists) {
      const next = this.saveReport({
        ...report,
        selectedMissionIds: report.selectedMissionIds.filter(
          (id) => id !== missionId,
        ),
      })
      return { report: next }
    }

    if (
      report.selectedMissionIds.length >= APP_CONFIG.RULES.TOTAL_REQUIRED_MISSIONS
    ) {
      return { report, limitReached: true }
    }

    const next = this.saveReport({
      ...report,
      selectedMissionIds: [...report.selectedMissionIds, missionId],
    })
    return { report: next }
  },

  addCustomMission(
    userId: string,
    input: CustomMissionInput,
    autoSelect = true,
  ): { report: CdcReport; mission: Mission } {
    const report = this.getReport(userId)
    const mission: Mission = {
      id: `custom-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      moduleId: input.moduleId,
      title: input.title.trim(),
      description: input.description.trim(),
      isCustom: true,
      createdByUserId: userId,
    }

    const canSelect =
      autoSelect &&
      report.status === 'EN_COURS' &&
      report.selectedMissionIds.length < APP_CONFIG.RULES.TOTAL_REQUIRED_MISSIONS

    const next = this.saveReport({
      ...report,
      customMissions: [...report.customMissions, mission],
      selectedMissionIds: canSelect
        ? [...report.selectedMissionIds, mission.id]
        : report.selectedMissionIds,
    })

    return { report: next, mission }
  },

  deleteCustomMission(userId: string, missionId: string): CdcReport {
    const report = this.getReport(userId)
    if (report.status === 'VALIDE') return report
    return this.saveReport({
      ...report,
      customMissions: report.customMissions.filter((m) => m.id !== missionId),
      selectedMissionIds: report.selectedMissionIds.filter(
        (id) => id !== missionId,
      ),
    })
  },

  submitReport(userId: string): CdcReport {
    const report = this.getReport(userId)
    const initialProgress = { ...report.progress }
    for (const id of report.selectedMissionIds) {
      if (typeof initialProgress[id] !== 'number') {
        initialProgress[id] = 0
      }
    }
    return this.saveReport({
      ...report,
      status: 'VALIDE',
      progress: initialProgress,
      submittedAt: new Date().toISOString(),
    })
  },

  updateMissionProgress(
    userId: string,
    missionId: string,
    value: number,
  ): CdcReport {
    const report = this.getReport(userId)
    const clamped = Math.max(0, Math.min(100, Math.round(value)))
    return this.saveReport({
      ...report,
      progress: {
        ...report.progress,
        [missionId]: clamped,
      },
    })
  },

  resetReportToBeforeCamp(userId: string): CdcReport {
    return this.saveReport(createEmptyReport(userId))
  },

  getAllCdcReports(): CdcWithReport[] {
    ensureSeeded()
    const users = this.getUsers().filter((u) => u.role_scout === 'CDC')
    return users.map((user) => {
      const report = this.getReport(user.id)
      return {
        user,
        report,
        resolvedMissions: resolveReportMissions(report),
        overallProgress: calculateOverallProgress(report),
      }
    })
  },

  resetDemoData(): void {
    window.localStorage.removeItem(STORAGE_KEYS.SEEDED)
    window.localStorage.removeItem(STORAGE_KEYS.USERS)
    window.localStorage.removeItem(STORAGE_KEYS.REPORTS)
    window.localStorage.removeItem(STORAGE_KEYS.SESSION_USER_ID)
    ensureSeeded()
  },
}
