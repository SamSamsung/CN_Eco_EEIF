import { APP_CONFIG } from '../config'
import { CATALOG_MISSIONS } from '../data/missions'
import type {
  CdcReport,
  CdcWithReport,
  CustomMissionInput,
  Mission,
  MissionProgressEntry,
  MissionReviewsMap,
  ProofFile,
  ScoutRole,
  User,
} from '../types'
import { createDemoPhotoDataUrl } from '../utils/fileProof'

/**
 * Couche d'abstraction de persistance (`services/db.ts`).
 *
 * Actuellement adossée à `localStorage` pour le prototype, cette interface
 * claire est prête à être branchée sur Supabase, Firebase ou une API REST
 * sans modifier les composants UI.
 */

const STORAGE_KEYS = {
  USERS: 'cn_eco_eeif_users_v2',
  REPORTS: 'cn_eco_eeif_reports_v2',
  SESSION_USER_ID: 'cn_eco_eeif_session_user_v2',
  SEEDED: 'cn_eco_eeif_seeded_v2',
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
    description: 'Preuves photo, validations QG & demandes en attente',
  },
  {
    id: 'qg-admin',
    label: 'Admin QG EEIF',
    roleBadge: 'QG_ADMIN',
    email: 'qg.admin@eeif.org',
    passwordHint: 'demo-qg',
    role: 'QG_ADMIN',
    description: 'Vue nationale QG, validation des preuves & exports',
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

function makeDemoProof(
  id: string,
  name: string,
  title: string,
  subtitle: string,
  accentHex: string,
  uploadedAt: string,
): ProofFile {
  return {
    id,
    name,
    mimeType: 'image/svg+xml',
    size: 18400,
    dataUrl: createDemoPhotoDataUrl(title, subtitle, accentHex),
    uploadedAt,
  }
}

const NOAM_SEED_REVIEWS: MissionReviewsMap = {
  'bois-eco-visu': {
    validatedPercent: 100,
    proposedPercent: 100,
    validationStatus: 'VALIDEE',
    proofs: [
      makeDemoProof(
        'seed-proof-eco-visu',
        'panneaux-ecorce-equipes.jpg',
        'Eco-visu sur écorces',
        'Panneaux de coins d’équipe gravés sans planches neuves',
        '#2F6840',
        '2026-07-12T10:15:00.000Z',
      ),
    ],
    cdcNote:
      'Tous les panneaux d’équipes réalisés directement sur écorces avec peinture biodégradable.',
    qgFeedback: 'Superbe réalisation, zéro planche gaspillée ! Validé à 100 %.',
    submittedAt: '2026-07-12T10:15:00.000Z',
    reviewedAt: '2026-07-12T16:30:00.000Z',
  },
  'bois-methodes-construction': {
    validatedPercent: 60,
    proposedPercent: 75,
    validationStatus: 'VALIDEE',
    proofs: [
      makeDemoProof(
        'seed-proof-tenon',
        'table-a-feu-vis-tenon.jpg',
        'Assemblage sans clous',
        'Tables à feu montées par vis réutilisables et tenons',
        '#2F6840',
        '2026-07-14T15:00:00.000Z',
      ),
    ],
    cdcNote: 'Tables et portique assemblés avec des vis, reste le coin cuisine.',
    qgFeedback:
      'Très bon avancement ! Validé à 60 % en attendant la photo du coin cuisine terminé.',
    submittedAt: '2026-07-14T15:00:00.000Z',
    reviewedAt: '2026-07-14T18:10:00.000Z',
  },
  'bois-nique-veillee-finale': {
    validatedPercent: 0,
    proposedPercent: 50,
    validationStatus: 'EN_ATTENTE',
    proofs: [
      makeDemoProof(
        'seed-proof-scierie',
        'accord-scierie-locale.jpg',
        'Reprise bois · Scierie',
        'Bon de reprise confirmé avec la scierie à 8 km du terrain',
        '#2F6840',
        '2026-07-18T11:20:00.000Z',
      ),
    ],
    cdcNote:
      'Accord validé avec la scierie voisine pour déposer tout le bois démonté en fin de camp.',
    submittedAt: '2026-07-18T11:20:00.000Z',
  },
  'feu-couvercles-cuisson': {
    validatedPercent: 100,
    proposedPercent: 100,
    validationStatus: 'VALIDEE',
    proofs: [
      makeDemoProof(
        'seed-proof-gaz',
        'cuisine-couvercles.jpg',
        'Cuisson économe en gaz',
        'Toutes les marmites équipées de couvercles sur les réchauds',
        '#C65122',
        '2026-07-13T12:40:00.000Z',
      ),
    ],
    cdcNote: 'Couvercles systématiques sur chaque marmite dès J1.',
    qgFeedback: 'Parfait, conforme aux consignes.',
    submittedAt: '2026-07-13T12:40:00.000Z',
    reviewedAt: '2026-07-13T17:00:00.000Z',
  },
  'eau-savons-biodegradables': {
    validatedPercent: 100,
    proposedPercent: 100,
    validationStatus: 'VALIDEE',
    proofs: [
      makeDemoProof(
        'seed-proof-savon',
        'facture-savons-ecolabel.jpg',
        'Savons biodégradables',
        'Dotation collective savon de Marseille & liquide Écolabel',
        '#0F67AD',
        '2026-07-10T09:30:00.000Z',
      ),
    ],
    cdcNote: 'Facture intendance et photo des bidons Écolabel distribués.',
    qgFeedback: 'Validé à 100 %.',
    submittedAt: '2026-07-10T09:30:00.000Z',
    reviewedAt: '2026-07-11T08:45:00.000Z',
  },
  'eau-vaisselle-trois-bacs': {
    validatedPercent: 75,
    proposedPercent: 75,
    validationStatus: 'VALIDEE',
    proofs: [
      makeDemoProof(
        'seed-proof-3bacs',
        'station-vaisselle-3-bacs.jpg',
        'Vaisselle en 3 bacs',
        'Installation opérationnelle avec filtre à graisses',
        '#0F67AD',
        '2026-07-15T14:00:00.000Z',
      ),
    ],
    cdcNote: '3 bacs en place et affichages collés pour les jeunes.',
    qgFeedback: 'Très clair, validé à 75 %.',
    submittedAt: '2026-07-15T14:00:00.000Z',
    reviewedAt: '2026-07-15T19:00:00.000Z',
  },
  'alim-repas-vegetariens': {
    validatedPercent: 80,
    proposedPercent: 80,
    validationStatus: 'VALIDEE',
    proofs: [
      makeDemoProof(
        'seed-proof-menus',
        'grille-menus-vegetariens.jpg',
        'Menus végétariens',
        'Grille de menus validée : 60 % de repas végétariens',
        '#5D8022',
        '2026-07-16T09:00:00.000Z',
      ),
    ],
    cdcNote: 'Grille des 2 premières semaines : 60 % de repas végé.',
    qgFeedback: 'Objectif dépassé, bravo !',
    submittedAt: '2026-07-16T09:00:00.000Z',
    reviewedAt: '2026-07-16T11:30:00.000Z',
  },
  'matos-inventaire-reemploi': {
    validatedPercent: 100,
    proposedPercent: 100,
    validationStatus: 'VALIDEE',
    proofs: [
      makeDemoProof(
        'seed-proof-inventaire',
        'inventaire-local-gl.jpg',
        'Inventaire local GL',
        'Checklist complète vérifiée avant les commandes',
        '#1D4E9E',
        '2026-07-05T16:00:00.000Z',
      ),
    ],
    cdcNote: 'Inventaire complet effectué avec le GL voisin.',
    qgFeedback: 'Validé à 100 %.',
    submittedAt: '2026-07-05T16:00:00.000Z',
    reviewedAt: '2026-07-06T10:00:00.000Z',
  },
  'dechets-compost-camp': {
    validatedPercent: 40,
    proposedPercent: 80,
    validationStatus: 'EN_ATTENTE',
    proofs: [
      makeDemoProof(
        'seed-proof-compost',
        'composteur-terrain.jpg',
        'Composteur de camp',
        'Bac à compost actif avec apport de matière sèche quotidien',
        '#0F7B6C',
        '2026-07-18T17:45:00.000Z',
      ),
    ],
    cdcNote:
      'Le composteur tourne bien depuis 10 jours avec le broyat de feuilles mortes.',
    submittedAt: '2026-07-18T17:45:00.000Z',
    reviewedAt: '2026-07-12T10:00:00.000Z',
  },
  'custom-noam-1': {
    validatedPercent: 90,
    proposedPercent: 90,
    validationStatus: 'VALIDEE',
    proofs: [
      makeDemoProof(
        'seed-proof-brigade',
        'planning-brigade-verte.jpg',
        'Brigade Verte tournante',
        'Tableau de rotation affiché au coin info du camp',
        '#0F7B6C',
        '2026-07-17T18:00:00.000Z',
      ),
    ],
    cdcNote: 'Chaque équipe est passée au moins une fois, gros succès au quiz.',
    qgFeedback: 'Excellente initiative pédagogique, validée à 90 % !',
    submittedAt: '2026-07-17T18:00:00.000Z',
    reviewedAt: '2026-07-17T20:15:00.000Z',
  },
}

const SEED_REPORTS: Record<string, CdcReport> = {
  'user-cdc-sarah': {
    userId: 'user-cdc-sarah',
    status: 'EN_COURS',
    selectedMissionIds: [],
    customMissions: [],
    progress: {},
    missionReviews: {},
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
    progress: Object.fromEntries(
      Object.entries(NOAM_SEED_REVIEWS).map(([id, entry]) => [
        id,
        entry.validatedPercent,
      ]),
    ),
    missionReviews: NOAM_SEED_REVIEWS,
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
    missionReviews: {},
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

function writeJson<T>(key: string, value: T): boolean {
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
    return true
  } catch {
    return false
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
    missionReviews: {},
    updatedAt: new Date().toISOString(),
  }
}

export function getMissionReviewEntry(
  report: CdcReport,
  missionId: string,
): MissionProgressEntry {
  const existing = report.missionReviews?.[missionId]
  if (existing) return existing
  const legacyPercent = report.progress?.[missionId] ?? 0
  return {
    validatedPercent: legacyPercent,
    validationStatus: legacyPercent > 0 ? 'VALIDEE' : 'NON_DEMARREE',
    proofs: [],
  }
}

function normalizeReport(raw: CdcReport): CdcReport {
  const reviews: MissionReviewsMap = { ...(raw.missionReviews ?? {}) }
  const syncedProgress: Record<string, number> = { ...(raw.progress ?? {}) }

  for (const id of raw.selectedMissionIds) {
    if (!reviews[id]) {
      const legacy = syncedProgress[id] ?? 0
      reviews[id] = {
        validatedPercent: legacy,
        validationStatus: legacy > 0 ? 'VALIDEE' : 'NON_DEMARREE',
        proofs: [],
      }
    }
    syncedProgress[id] = reviews[id].validatedPercent
  }

  return {
    ...raw,
    progress: syncedProgress,
    missionReviews: reviews,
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

/**
 * Calcule la progression officielle globale (moyenne des pourcentages validés par le QG).
 */
export function calculateOverallProgress(report: CdcReport): number {
  if (report.selectedMissionIds.length === 0) return 0
  const total = report.selectedMissionIds.reduce((sum, id) => {
    const entry = getMissionReviewEntry(report, id)
    return sum + Math.max(0, Math.min(100, entry.validatedPercent))
  }, 0)
  return Math.round(total / report.selectedMissionIds.length)
}

export function countPendingReviews(report: CdcReport): number {
  if (report.status !== 'VALIDE') return 0
  return report.selectedMissionIds.filter(
    (id) => getMissionReviewEntry(report, id).validationStatus === 'EN_ATTENTE',
  ).length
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
        error:
          'Un compte existe déjà avec cette adresse email. Essayez de vous connecter.',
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
    return normalizeReport(reports[userId])
  },

  saveReport(report: CdcReport): CdcReport {
    ensureSeeded()
    const reports = readJson<Record<string, CdcReport>>(
      STORAGE_KEYS.REPORTS,
      SEED_REPORTS,
    )
    const nextReport = normalizeReport({
      ...report,
      updatedAt: new Date().toISOString(),
    })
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
    const initialReviews: MissionReviewsMap = { ...report.missionReviews }

    for (const id of report.selectedMissionIds) {
      if (typeof initialProgress[id] !== 'number') {
        initialProgress[id] = 0
      }
      if (!initialReviews[id]) {
        initialReviews[id] = {
          validatedPercent: 0,
          validationStatus: 'NON_DEMARREE',
          proofs: [],
        }
      }
    }

    return this.saveReport({
      ...report,
      status: 'VALIDE',
      progress: initialProgress,
      missionReviews: initialReviews,
      submittedAt: new Date().toISOString(),
    })
  },

  /**
   * Soumission d'une proposition d'avancement par le CDC.
   * Exige impérativement au moins une photo ou un fichier justificatif.
   * Le statut passe à `EN_ATTENTE` jusqu'à validation / décision du QG.
   */
  submitMissionProgressProposal(
    userId: string,
    missionId: string,
    payload: {
      proposedPercent: number
      proofs: ProofFile[]
      cdcNote?: string
    },
  ): { report?: CdcReport; error?: string } {
    if (!payload.proofs || payload.proofs.length === 0) {
      return {
        error:
          'Vous devez ajouter au moins une photo, une vidéo ou un fichier justificatif pour proposer un avancement.',
      }
    }

    const report = this.getReport(userId)
    const prev = getMissionReviewEntry(report, missionId)
    const clampedProposed = Math.max(
      0,
      Math.min(100, Math.round(payload.proposedPercent)),
    )

    const updatedEntry: MissionProgressEntry = {
      ...prev,
      proposedPercent: clampedProposed,
      validationStatus: 'EN_ATTENTE',
      proofs: [...prev.proofs, ...payload.proofs],
      cdcNote: payload.cdcNote?.trim() || prev.cdcNote,
      submittedAt: new Date().toISOString(),
    }

    const next = this.saveReport({
      ...report,
      missionReviews: {
        ...report.missionReviews,
        [missionId]: updatedEntry,
      },
    })

    return { report: next }
  },

  /**
   * Validation ou ajustement de l'avancement par le QG.
   * Le QG peut accepter le % proposé par le CDC ou décider librement d'un autre %
   * (ex. CDC propose 50 %, le QG valide 40 %).
   */
  reviewMissionProgressByQg(
    cdcUserId: string,
    missionId: string,
    payload: {
      validatedPercent: number
      qgFeedback?: string
    },
  ): CdcReport {
    const report = this.getReport(cdcUserId)
    const prev = getMissionReviewEntry(report, missionId)
    const clampedValidated = Math.max(
      0,
      Math.min(100, Math.round(payload.validatedPercent)),
    )

    const updatedEntry: MissionProgressEntry = {
      ...prev,
      validatedPercent: clampedValidated,
      validationStatus: 'VALIDEE',
      qgFeedback: payload.qgFeedback?.trim() || undefined,
      reviewedAt: new Date().toISOString(),
    }

    return this.saveReport({
      ...report,
      progress: {
        ...report.progress,
        [missionId]: clampedValidated,
      },
      missionReviews: {
        ...report.missionReviews,
        [missionId]: updatedEntry,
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
        pendingReviewsCount: countPendingReviews(report),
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
