import { APP_CONFIG } from '../config'
import { CATALOG_MISSIONS } from '../data/missions'
import type {
  Camp,
  CampBranch,
  CampReport,
  CampWithReport,
  CustomMissionInput,
  EditorAttribution,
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
 * Modèle collaboratif par Camp (`BC 1`, `BM 1`, etc.) accessible via Passeport EI :
 * - Tous les CDC et Animateurs rattachés à un même camp modifient le même dossier partagé.
 * - Classement inter-camps sur 100 par branche (`BC` / `BM`), Label Éco QG et écusson Nevet 2026.
 */

const STORAGE_KEYS = {
  CAMPS: 'cn_eco_eeif_camps_v4',
  USERS: 'cn_eco_eeif_users_v4',
  REPORTS: 'cn_eco_eeif_reports_v4',
  SESSION_USER_ID: 'cn_eco_eeif_session_user_v4',
  SEEDED: 'cn_eco_eeif_seeded_v4',
} as const

export const COMPETITION_SEASON_YEAR = 2026

export interface DemoAccountInfo {
  id: string
  label: string
  roleBadge: string
  campCode?: string
  email: string
  passeportEiId: string
  role: ScoutRole
  description: string
  phase?: 'avant' | 'apres'
}

export const DEMO_ACCOUNTS: DemoAccountInfo[] = [
  {
    id: 'cdc-bm1',
    label: 'Sarah Cohen',
    roleBadge: 'CDC · BM 1',
    campCode: 'BM 1',
    email: 'sarah.cohen@eeif.org',
    passeportEiId: 'EI-2026-1042',
    role: 'CDC',
    phase: 'avant',
    description: 'Avant le camp BM 1 (partagé avec Yohann)',
  },
  {
    id: 'anim-bm1',
    label: 'Yohann Sebban',
    roleBadge: 'Animateur · BM 1',
    campCode: 'BM 1',
    email: 'yohann.sebban@eeif.org',
    passeportEiId: 'EI-2026-1089',
    role: 'ANIMATEUR',
    phase: 'avant',
    description: 'Même camp BM 1 — continuer les modifs de Sarah',
  },
  {
    id: 'cdc-bc1',
    label: 'Noam Lévy',
    roleBadge: 'CDC · BC 1 🏆',
    campCode: 'BC 1',
    email: 'noam.levy@eeif.org',
    passeportEiId: 'EI-2026-1120',
    role: 'CDC',
    phase: 'apres',
    description: '1er BC · Labélisé Éco QG & Écusson Nevet 2026',
  },
  {
    id: 'qg-admin',
    label: 'Admin QG EEIF',
    roleBadge: 'QG_ADMIN',
    email: 'qg.admin@eeif.org',
    passeportEiId: 'EI-2026-0001',
    role: 'QG_ADMIN',
    description: 'Vue nationale QG, preuves, classement & Label Éco',
  },
]

const SEED_CAMPS: Camp[] = [
  {
    id: 'camp-bm-1',
    branch: 'BM',
    number: 1,
    code: 'BM 1',
    groupeLocal: 'GL Robert Gamzon — Paris',
    createdAt: '2026-05-10T09:00:00.000Z',
  },
  {
    id: 'camp-bm-2',
    branch: 'BM',
    number: 2,
    code: 'BM 2',
    groupeLocal: 'GL Simone Veil — Neuilly',
    createdAt: '2026-05-11T12:00:00.000Z',
  },
  {
    id: 'camp-bm-3',
    branch: 'BM',
    number: 3,
    code: 'BM 3',
    groupeLocal: 'GL Henri Schilli — Toulouse',
    createdAt: '2026-05-14T16:00:00.000Z',
  },
  {
    id: 'camp-bc-1',
    branch: 'BC',
    number: 1,
    code: 'BC 1',
    groupeLocal: 'GL Marianne Cohn — Lyon',
    createdAt: '2026-05-12T14:00:00.000Z',
  },
  {
    id: 'camp-bc-2',
    branch: 'BC',
    number: 2,
    code: 'BC 2',
    groupeLocal: 'GL Edmond Fleg — Marseille',
    createdAt: '2026-05-15T11:00:00.000Z',
  },
  {
    id: 'camp-bc-3',
    branch: 'BC',
    number: 3,
    code: 'BC 3',
    groupeLocal: 'GL René Cassin — Strasbourg',
    createdAt: '2026-05-16T09:30:00.000Z',
  },
]

const SEED_USERS: User[] = [
  {
    id: 'user-cdc-sarah',
    prenom: 'Sarah',
    nom: 'Cohen',
    email: 'sarah.cohen@eeif.org',
    passeportEiId: 'EI-2026-1042',
    role_scout: 'CDC',
    campId: 'camp-bm-1',
    groupeLocal: 'GL Robert Gamzon — Paris',
    createdAt: '2026-05-10T09:00:00.000Z',
  },
  {
    id: 'user-anim-yohann',
    prenom: 'Yohann',
    nom: 'Sebban',
    email: 'yohann.sebban@eeif.org',
    passeportEiId: 'EI-2026-1089',
    role_scout: 'ANIMATEUR',
    campId: 'camp-bm-1',
    groupeLocal: 'GL Robert Gamzon — Paris',
    createdAt: '2026-05-11T10:20:00.000Z',
  },
  {
    id: 'user-cdc-raphael',
    prenom: 'Raphaël',
    nom: 'Dayan',
    email: 'raphael.dayan@eeif.org',
    passeportEiId: 'EI-2026-1310',
    role_scout: 'CDC',
    campId: 'camp-bm-2',
    groupeLocal: 'GL Simone Veil — Neuilly',
    createdAt: '2026-05-11T12:00:00.000Z',
  },
  {
    id: 'user-anim-ines',
    prenom: 'Inès',
    nom: 'Fitoussi',
    email: 'ines.fitoussi@eeif.org',
    passeportEiId: 'EI-2026-1344',
    role_scout: 'ANIMATEUR',
    campId: 'camp-bm-2',
    groupeLocal: 'GL Simone Veil — Neuilly',
    createdAt: '2026-05-11T13:15:00.000Z',
  },
  {
    id: 'user-cdc-david',
    prenom: 'David',
    nom: 'Amar',
    email: 'david.amar@eeif.org',
    passeportEiId: 'EI-2026-1402',
    role_scout: 'CDC',
    campId: 'camp-bm-3',
    groupeLocal: 'GL Henri Schilli — Toulouse',
    createdAt: '2026-05-14T16:00:00.000Z',
  },
  {
    id: 'user-qg-admin',
    prenom: 'Admin',
    nom: 'QG EEIF',
    email: 'qg.admin@eeif.org',
    passeportEiId: 'EI-2026-0001',
    role_scout: 'QG_ADMIN',
    groupeLocal: 'Centre National — 27 av. de Ségur',
    createdAt: '2026-05-01T08:00:00.000Z',
  },
  {
    id: 'user-cdc-noam',
    prenom: 'Noam',
    nom: 'Lévy',
    email: 'noam.levy@eeif.org',
    passeportEiId: 'EI-2026-1120',
    role_scout: 'CDC',
    campId: 'camp-bc-1',
    groupeLocal: 'GL Marianne Cohn — Lyon',
    createdAt: '2026-05-12T14:30:00.000Z',
  },
  {
    id: 'user-anim-maya',
    prenom: 'Maya',
    nom: 'Azoulay',
    email: 'maya.azoulay@eeif.org',
    passeportEiId: 'EI-2026-1154',
    role_scout: 'ANIMATEUR',
    campId: 'camp-bc-1',
    groupeLocal: 'GL Marianne Cohn — Lyon',
    createdAt: '2026-05-13T09:45:00.000Z',
  },
  {
    id: 'user-cdc-lea',
    prenom: 'Léa',
    nom: 'Benhamou',
    email: 'lea.benhamou@eeif.org',
    passeportEiId: 'EI-2026-1208',
    role_scout: 'CDC',
    campId: 'camp-bc-2',
    groupeLocal: 'GL Edmond Fleg — Marseille',
    createdAt: '2026-05-15T11:15:00.000Z',
  },
  {
    id: 'user-cdc-ethan',
    prenom: 'Ethan',
    nom: 'Mizrahi',
    email: 'ethan.mizrahi@eeif.org',
    passeportEiId: 'EI-2026-1512',
    role_scout: 'CDC',
    campId: 'camp-bc-3',
    groupeLocal: 'GL René Cassin — Strasbourg',
    createdAt: '2026-05-16T09:30:00.000Z',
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

function makeValidatedReviews(
  scores: Record<string, number>,
  submitterName: string,
): MissionReviewsMap {
  const result: MissionReviewsMap = {}
  for (const [missionId, pct] of Object.entries(scores)) {
    result[missionId] = {
      validatedPercent: pct,
      proposedPercent: pct,
      validationStatus: pct > 0 ? 'VALIDEE' : 'NON_DEMARREE',
      proofs:
        pct > 0
          ? [
              makeDemoProof(
                `seed-${missionId}-${pct}`,
                `preuve-${missionId}.jpg`,
                'Justificatif terrain',
                `Validé par le QG à ${pct} %`,
                '#2e6f46',
                '2026-07-15T12:00:00.000Z',
              ),
            ]
          : [],
      submittedByName: pct > 0 ? submitterName : undefined,
      qgFeedback: pct > 0 ? `Validé par le QG à ${pct} %.` : undefined,
      submittedAt: pct > 0 ? '2026-07-15T12:00:00.000Z' : undefined,
      reviewedAt: pct > 0 ? '2026-07-16T09:00:00.000Z' : undefined,
    }
  }
  return result
}

const BC1_SEED_REVIEWS: MissionReviewsMap = {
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
    submittedByName: 'Noam Lévy',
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
    submittedByName: 'Maya Azoulay',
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
    submittedByName: 'Noam Lévy',
    submittedAt: '2026-07-18T11:20:00.000Z',
  },
  'alim-adapter-commandes': {
    validatedPercent: 100,
    proposedPercent: 100,
    validationStatus: 'VALIDEE',
    proofs: [
      makeDemoProof(
        'seed-proof-commandes',
        'ajustement-commandes-intendance.jpg',
        'Commandes ajustées',
        'Quantités adaptées chaque jour selon ce qui a été mangé par les enfants',
        '#2e6f46',
        '2026-07-13T12:40:00.000Z',
      ),
    ],
    cdcNote: 'Point quotidien avec l’intendance pour adapter les commandes aux restes réels.',
    submittedByName: 'Maya Azoulay',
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
    submittedByName: 'Noam Lévy',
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
    submittedByName: 'Maya Azoulay',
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
    submittedByName: 'Noam Lévy',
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
    submittedByName: 'Noam Lévy',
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
    submittedByName: 'Maya Azoulay',
    submittedAt: '2026-07-18T17:45:00.000Z',
    reviewedAt: '2026-07-12T10:00:00.000Z',
  },
  'custom-bc1-1': {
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
    submittedByName: 'Maya Azoulay',
    qgFeedback: 'Excellente initiative pédagogique, validée à 90 % !',
    submittedAt: '2026-07-17T18:00:00.000Z',
    reviewedAt: '2026-07-17T20:15:00.000Z',
  },
}

const BM2_SCORES: Record<string, number> = {
  'bois-eco-visu': 80,
  'bois-local': 90,
  'feu-bonbonnes-rechargeables': 75,
  'feu-allumage-naturel': 100,
  'eau-savons-biodegradables': 85,
  'eau-douches-chrono': 50,
  'alim-circuits-courts-saison': 70,
  'matos-seconde-main-deguisements': 60,
  'dechets-point-tri-pedagogique': 70,
  'dechets-piles-rechargeables': 40,
}

const BM3_SCORES: Record<string, number> = {
  'bois-methodes-construction': 60,
  'bois-auto-recyclage': 50,
  'feu-couvercles-cuisson': 70,
  'eau-gourdes-zero-bouteille': 80,
  'alim-vrac-grand-conditionnement': 45,
  'alim-adapter-commandes': 55,
  'matos-vaisselle-durable': 60,
  'matos-atelier-reparation': 20,
  'dechets-compost-camp': 40,
  'matos-textile-eco-serigraphie': 0,
}

const BC2_SCORES: Record<string, number> = {
  'bois-local': 70,
  'bois-auto-recyclage': 60,
  'alim-adapter-commandes': 80,
  'eau-gourdes-zero-bouteille': 90,
  'alim-circuits-courts-saison': 50,
  'alim-pesee-antigaspi': 40,
  'matos-vaisselle-durable': 70,
  'matos-goodies-utiles-zero-gadget': 40,
  'dechets-point-tri-pedagogique': 60,
  'dechets-objectif-sacs-reduits': 20,
}

const BC3_SCORES: Record<string, number> = {
  'bois-eco-visu': 50,
  'bois-local': 40,
  'eau-gourdes-zero-bouteille': 60,
  'alim-service-formats': 30,
  'eau-savons-biodegradables': 70,
  'alim-repas-vegetariens': 50,
  'matos-inventaire-reemploi': 40,
  'matos-seconde-main-deguisements': 20,
  'dechets-compost-camp': 30,
  'dechets-piles-rechargeables': 30,
}

const SEED_REPORTS: Record<string, CampReport> = {
  'camp-bm-1': {
    campId: 'camp-bm-1',
    status: 'EN_COURS',
    selectedMissionIds: [
      'bois-eco-visu',
      'feu-couvercles-cuisson',
      'eau-gourdes-zero-bouteille',
    ],
    customMissions: [],
    progress: {},
    missionReviews: {},
    lastEditedBy: {
      userId: 'user-cdc-sarah',
      fullName: 'Sarah Cohen',
      role: 'CDC',
    },
    updatedAt: '2026-06-18T10:15:00.000Z',
  },
  'camp-bm-2': {
    campId: 'camp-bm-2',
    status: 'VALIDE',
    selectedMissionIds: Object.keys(BM2_SCORES),
    customMissions: [],
    progress: BM2_SCORES,
    missionReviews: makeValidatedReviews(BM2_SCORES, 'Raphaël Dayan'),
    ecoLabeled: true,
    ecoLabeledAt: '2026-07-19T10:30:00.000Z',
    ecoLabelYear: COMPETITION_SEASON_YEAR,
    lastEditedBy: {
      userId: 'user-anim-ines',
      fullName: 'Inès Fitoussi',
      role: 'ANIMATEUR',
    },
    submittedBy: {
      userId: 'user-cdc-raphael',
      fullName: 'Raphaël Dayan',
      role: 'CDC',
    },
    submittedAt: '2026-06-08T15:00:00.000Z',
    updatedAt: '2026-07-17T14:20:00.000Z',
  },
  'camp-bm-3': {
    campId: 'camp-bm-3',
    status: 'VALIDE',
    selectedMissionIds: Object.keys(BM3_SCORES),
    customMissions: [],
    progress: BM3_SCORES,
    missionReviews: makeValidatedReviews(BM3_SCORES, 'David Amar'),
    lastEditedBy: {
      userId: 'user-cdc-david',
      fullName: 'David Amar',
      role: 'CDC',
    },
    submittedBy: {
      userId: 'user-cdc-david',
      fullName: 'David Amar',
      role: 'CDC',
    },
    submittedAt: '2026-06-10T11:30:00.000Z',
    updatedAt: '2026-07-16T18:00:00.000Z',
  },
  'camp-bc-1': {
    campId: 'camp-bc-1',
    status: 'VALIDE',
    selectedMissionIds: [
      'bois-eco-visu',
      'bois-methodes-construction',
      'bois-nique-veillee-finale',
      'alim-adapter-commandes',
      'eau-savons-biodegradables',
      'eau-vaisselle-trois-bacs',
      'alim-repas-vegetariens',
      'matos-inventaire-reemploi',
      'dechets-compost-camp',
      'custom-bc1-1',
    ],
    customMissions: [
      {
        id: 'custom-bc1-1',
        moduleId: 'dechets',
        title: 'Brigade Verte tournante par équipe',
        description:
          'Chaque jour, une équipe différente vérifie la station de tri, le compost et anime un quiz éco de 5 minutes après le repas.',
        isCustom: true,
        createdByUserId: 'user-anim-maya',
        createdByName: 'Maya Azoulay',
      },
    ],
    progress: Object.fromEntries(
      Object.entries(BC1_SEED_REVIEWS).map(([id, entry]) => [
        id,
        entry.validatedPercent,
      ]),
    ),
    missionReviews: BC1_SEED_REVIEWS,
    ecoLabeled: true,
    ecoLabeledAt: '2026-07-19T10:00:00.000Z',
    ecoLabelYear: COMPETITION_SEASON_YEAR,
    lastEditedBy: {
      userId: 'user-anim-maya',
      fullName: 'Maya Azoulay',
      role: 'ANIMATEUR',
    },
    submittedBy: {
      userId: 'user-cdc-noam',
      fullName: 'Noam Lévy',
      role: 'CDC',
    },
    submittedAt: '2026-06-02T16:45:00.000Z',
    updatedAt: '2026-07-18T19:20:00.000Z',
  },
  'camp-bc-2': {
    campId: 'camp-bc-2',
    status: 'VALIDE',
    selectedMissionIds: Object.keys(BC2_SCORES),
    customMissions: [],
    progress: BC2_SCORES,
    missionReviews: makeValidatedReviews(BC2_SCORES, 'Léa Benhamou'),
    lastEditedBy: {
      userId: 'user-cdc-lea',
      fullName: 'Léa Benhamou',
      role: 'CDC',
    },
    submittedBy: {
      userId: 'user-cdc-lea',
      fullName: 'Léa Benhamou',
      role: 'CDC',
    },
    submittedAt: '2026-06-07T09:10:00.000Z',
    updatedAt: '2026-07-15T16:40:00.000Z',
  },
  'camp-bc-3': {
    campId: 'camp-bc-3',
    status: 'VALIDE',
    selectedMissionIds: Object.keys(BC3_SCORES),
    customMissions: [],
    progress: BC3_SCORES,
    missionReviews: makeValidatedReviews(BC3_SCORES, 'Ethan Mizrahi'),
    lastEditedBy: {
      userId: 'user-cdc-ethan',
      fullName: 'Ethan Mizrahi',
      role: 'CDC',
    },
    submittedBy: {
      userId: 'user-cdc-ethan',
      fullName: 'Ethan Mizrahi',
      role: 'CDC',
    },
    submittedAt: '2026-06-09T14:00:00.000Z',
    updatedAt: '2026-07-14T11:20:00.000Z',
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
    writeJson(STORAGE_KEYS.CAMPS, SEED_CAMPS)
    writeJson(STORAGE_KEYS.USERS, SEED_USERS)
    writeJson(STORAGE_KEYS.REPORTS, SEED_REPORTS)
    window.localStorage.setItem(STORAGE_KEYS.SEEDED, 'true')
    window.localStorage.setItem('cn_eco_eeif_bm_winner_v1', 'true')
    window.localStorage.setItem('cn_eco_eeif_bc_no_feu_gaz_v1', 'true')
    return
  }

  // Migration douce : s'assure que le 1er de BM (BM 2) est également labélisé Éco
  // aux côtés du 1er de BC (BC 1) sur les sessions déjà initialisées.
  if (!window.localStorage.getItem('cn_eco_eeif_bm_winner_v1')) {
    const camps = readJson<Camp[]>(STORAGE_KEYS.CAMPS, SEED_CAMPS)
    const reports = readJson<Record<string, CampReport>>(
      STORAGE_KEYS.REPORTS,
      SEED_REPORTS,
    )
    const bmCamps = camps.filter((c) => c.branch === 'BM')
    const hasBmWinner = bmCamps.some((c) => Boolean(reports[c.id]?.ecoLabeled))
    if (!hasBmWinner && reports['camp-bm-2']) {
      reports['camp-bm-2'] = {
        ...reports['camp-bm-2'],
        ecoLabeled: true,
        ecoLabeledAt: '2026-07-19T10:30:00.000Z',
        ecoLabelYear: COMPETITION_SEASON_YEAR,
      }
      writeJson(STORAGE_KEYS.REPORTS, reports)
    }
    window.localStorage.setItem('cn_eco_eeif_bm_winner_v1', 'true')
  }

  // Migration douce : retire les missions « Feu / Gaz » des camps BC existants
  // (les camps BC disposent désormais de 5 modules sans Feu / Gaz).
  if (!window.localStorage.getItem('cn_eco_eeif_bc_no_feu_gaz_v1')) {
    const camps = readJson<Camp[]>(STORAGE_KEYS.CAMPS, SEED_CAMPS)
    const reports = readJson<Record<string, CampReport>>(
      STORAGE_KEYS.REPORTS,
      SEED_REPORTS,
    )
    const feuCatalogIds = new Set(
      CATALOG_MISSIONS.filter((m) => m.moduleId === 'feu_gaz').map((m) => m.id),
    )
    let changed = false

    for (const camp of camps) {
      if (camp.branch !== 'BC') continue
      const existing = reports[camp.id]
      if (!existing) continue

      const feuCustomIds = new Set(
        (existing.customMissions ?? [])
          .filter((m) => m.moduleId === 'feu_gaz')
          .map((m) => m.id),
      )
      const isFeuId = (id: string) =>
        feuCatalogIds.has(id) || feuCustomIds.has(id)

      const hasFeu =
        existing.selectedMissionIds.some(isFeuId) || feuCustomIds.size > 0
      if (!hasFeu) continue

      const seedReplacement = SEED_REPORTS[camp.id]
      if (seedReplacement && existing.status === 'VALIDE') {
        reports[camp.id] = {
          ...seedReplacement,
          ecoLabeled: existing.ecoLabeled ?? seedReplacement.ecoLabeled,
          ecoLabeledAt: existing.ecoLabeledAt ?? seedReplacement.ecoLabeledAt,
          ecoLabelYear: existing.ecoLabelYear ?? seedReplacement.ecoLabelYear,
        }
      } else {
        const cleanedSelected = existing.selectedMissionIds.filter(
          (id) => !isFeuId(id),
        )
        const cleanedCustom = (existing.customMissions ?? []).filter(
          (m) => m.moduleId !== 'feu_gaz',
        )
        const cleanedProgress: Record<string, number> = {}
        for (const [k, v] of Object.entries(existing.progress ?? {})) {
          if (!isFeuId(k)) cleanedProgress[k] = v
        }
        const cleanedReviews: MissionReviewsMap = {}
        for (const [k, v] of Object.entries(existing.missionReviews ?? {})) {
          if (!isFeuId(k)) cleanedReviews[k] = v
        }
        reports[camp.id] = {
          ...existing,
          selectedMissionIds: cleanedSelected,
          customMissions: cleanedCustom,
          progress: cleanedProgress,
          missionReviews: cleanedReviews,
        }
      }
      changed = true
    }

    if (changed) {
      writeJson(STORAGE_KEYS.REPORTS, reports)
    }
    window.localStorage.setItem('cn_eco_eeif_bc_no_feu_gaz_v1', 'true')
  }

  // Migration douce : remplace les anciennes missions retirées du catalogue
  // par les nouvelles missions officielles sur les sessions déjà initialisées.
  if (!window.localStorage.getItem('cn_eco_eeif_catalog_v2_migrated')) {
    const reports = readJson<Record<string, CampReport>>(
      STORAGE_KEYS.REPORTS,
      SEED_REPORTS,
    )
    const deprecatedIds = new Set([
      'feu-bois-mort-ramassage',
      'feu-mutualisation-bouteilles',
      'eau-recuperation-eaux-grises',
      'alim-gouters-maison',
      'dechets-dechetterie-clean-walk',
    ])
    const remap: Record<string, string> = {
      'feu-bois-mort-ramassage': 'feu-bonbonnes-rechargeables',
      'feu-mutualisation-bouteilles': 'feu-recuperation-bonbonnes-vides',
      'eau-recuperation-eaux-grises': 'alim-service-formats',
      'alim-gouters-maison': 'alim-adapter-commandes',
      'dechets-dechetterie-clean-walk': 'matos-textile-eco-serigraphie',
    }
    let changed = false

    for (const [campId, existing] of Object.entries(reports)) {
      const hasDeprecated = existing.selectedMissionIds.some((id) =>
        deprecatedIds.has(id),
      )
      if (!hasDeprecated) continue

      const nextSelected: string[] = []
      const nextProgress: Record<string, number> = {}
      const nextReviews: MissionReviewsMap = {}

      for (const id of existing.selectedMissionIds) {
        const mapped = remap[id] ?? id
        if (!nextSelected.includes(mapped)) {
          nextSelected.push(mapped)
        }
        if (existing.progress?.[id] !== undefined) {
          nextProgress[mapped] = existing.progress[id]
        }
        if (existing.missionReviews?.[id]) {
          nextReviews[mapped] = existing.missionReviews[id]
        }
      }

      reports[campId] = {
        ...existing,
        selectedMissionIds: nextSelected,
        progress: nextProgress,
        missionReviews: nextReviews,
      }
      changed = true
    }

    if (changed) {
      writeJson(STORAGE_KEYS.REPORTS, reports)
    }
    window.localStorage.setItem('cn_eco_eeif_catalog_v2_migrated', 'true')
  }
}

function createEmptyCampReport(
  campId: string,
  editor?: EditorAttribution,
): CampReport {
  return {
    campId,
    status: 'EN_COURS',
    selectedMissionIds: [],
    customMissions: [],
    progress: {},
    missionReviews: {},
    ecoLabeled: false,
    lastEditedBy: editor,
    updatedAt: new Date().toISOString(),
  }
}

export function userToEditor(user: User): EditorAttribution {
  return {
    userId: user.id,
    fullName: `${user.prenom} ${user.nom}`.trim(),
    role: user.role_scout,
  }
}

export function getMissionReviewEntry(
  report: CampReport,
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

function normalizeReport(raw: CampReport): CampReport {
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

export function resolveReportMissions(report: CampReport): Mission[] {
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
 * Calcule la progression officielle globale (note sur 100 basée sur les validations QG).
 */
export function calculateOverallProgress(report: CampReport): number {
  if (report.selectedMissionIds.length === 0) return 0
  const total = report.selectedMissionIds.reduce((sum, id) => {
    const entry = getMissionReviewEntry(report, id)
    return sum + Math.max(0, Math.min(100, entry.validatedPercent))
  }, 0)
  return Math.round(total / report.selectedMissionIds.length)
}

export function countPendingReviews(report: CampReport): number {
  if (report.status !== 'VALIDE') return 0
  return report.selectedMissionIds.filter(
    (id) => getMissionReviewEntry(report, id).validationStatus === 'EN_ATTENTE',
  ).length
}

/**
 * Classement trié des camps d'une branche donnée (note / 100 décroissante).
 */
export function sortBranchLeaderboard(
  reports: CampWithReport[],
  branch: CampBranch,
): CampWithReport[] {
  return reports
    .filter((item) => item.camp.branch === branch)
    .sort((a, b) => {
      if (b.overallProgress !== a.overallProgress) {
        return b.overallProgress - a.overallProgress
      }
      if (a.report.status !== b.report.status) {
        return a.report.status === 'VALIDE' ? -1 : 1
      }
      if (Boolean(b.report.ecoLabeled) !== Boolean(a.report.ecoLabeled)) {
        return b.report.ecoLabeled ? 1 : -1
      }
      return a.camp.number - b.camp.number
    })
}

function generatePasseportEiId(): string {
  const randomDigits = Math.floor(2000 + Math.random() * 7999)
  return `EI-${new Date().getFullYear()}-${randomDigits}`
}

export const dbService = {
  init(): void {
    ensureSeeded()
  },

  getCamps(): Camp[] {
    ensureSeeded()
    return readJson<Camp[]>(STORAGE_KEYS.CAMPS, SEED_CAMPS)
  },

  getCampById(campId?: string): Camp | null {
    if (!campId) return null
    return this.getCamps().find((c) => c.id === campId) ?? null
  },

  getNextCampNumber(branch: CampBranch): number {
    const sameBranch = this.getCamps().filter((c) => c.branch === branch)
    const maxNum = sameBranch.reduce((max, c) => Math.max(max, c.number), 0)
    return Math.max(sameBranch.length, maxNum) + 1
  },

  getNextCampCode(branch: CampBranch): string {
    return `${branch} ${this.getNextCampNumber(branch)}`
  },

  createCamp(branch: CampBranch, groupeLocal?: string): Camp {
    ensureSeeded()
    const camps = this.getCamps()
    const number = this.getNextCampNumber(branch)
    const code = `${branch} ${number}`
    const newCamp: Camp = {
      id: `camp-${branch.toLowerCase()}-${number}-${Date.now().toString(36).slice(-3)}`,
      branch,
      number,
      code,
      groupeLocal: groupeLocal?.trim() || undefined,
      createdAt: new Date().toISOString(),
    }

    writeJson(STORAGE_KEYS.CAMPS, [...camps, newCamp])

    const reports = readJson<Record<string, CampReport>>(
      STORAGE_KEYS.REPORTS,
      SEED_REPORTS,
    )
    reports[newCamp.id] = createEmptyCampReport(newCamp.id)
    writeJson(STORAGE_KEYS.REPORTS, reports)

    return newCamp
  },

  getUsers(): User[] {
    ensureSeeded()
    return readJson<User[]>(STORAGE_KEYS.USERS, SEED_USERS)
  },

  getCampMembers(campId?: string): User[] {
    if (!campId) return []
    return this.getUsers().filter((u) => u.campId === campId)
  },

  getCurrentUser(): User | null {
    ensureSeeded()
    const userId = window.localStorage.getItem(STORAGE_KEYS.SESSION_USER_ID)
    if (!userId) return null
    return this.getUsers().find((u) => u.id === userId) ?? null
  },

  loginWithPasseportEi(identifier: string): { user?: User; error?: string } {
    ensureSeeded()
    const normalized = identifier.trim().toLowerCase()
    const user = this.getUsers().find(
      (u) =>
        u.email.trim().toLowerCase() === normalized ||
        u.passeportEiId.trim().toLowerCase() === normalized,
    )
    if (!user) {
      return {
        error:
          'Aucun compte Passeport EI trouvé avec cet email ou identifiant. Utilisez un compte de démonstration ou créez votre accès.',
      }
    }
    window.localStorage.setItem(STORAGE_KEYS.SESSION_USER_ID, user.id)
    return { user }
  },

  registerUser(input: {
    prenom: string
    nom: string
    email: string
    passeportEiId?: string
    role_scout: ScoutRole
    campMode?: 'existing' | 'new'
    campId?: string
    newCampBranch?: CampBranch
    groupeLocal?: string
  }): { user?: User; camp?: Camp; error?: string } {
    ensureSeeded()
    const normalizedEmail = input.email.trim().toLowerCase()
    const users = this.getUsers()
    if (users.some((u) => u.email.trim().toLowerCase() === normalizedEmail)) {
      return {
        error:
          'Un compte Passeport EI existe déjà avec cette adresse email. Essayez de vous connecter.',
      }
    }

    const needsCamp =
      input.role_scout === 'CDC' || input.role_scout === 'ANIMATEUR'
    let linkedCamp: Camp | undefined

    if (needsCamp) {
      if (input.campMode === 'new') {
        const branch: CampBranch = input.newCampBranch ?? 'BM'
        linkedCamp = this.createCamp(branch, input.groupeLocal)
      } else {
        const found = this.getCampById(input.campId)
        if (!found) {
          return {
            error:
              'Veuillez sélectionner un camp existant (BC / BM) ou créer un nouveau camp.',
          }
        }
        linkedCamp = found
      }
    }

    const newUser: User = {
      id: `user-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      prenom: input.prenom.trim(),
      nom: input.nom.trim(),
      email: normalizedEmail,
      passeportEiId: input.passeportEiId?.trim() || generatePasseportEiId(),
      role_scout: input.role_scout,
      campId: linkedCamp?.id,
      groupeLocal:
        input.groupeLocal?.trim() || linkedCamp?.groupeLocal || undefined,
      createdAt: new Date().toISOString(),
    }

    writeJson(STORAGE_KEYS.USERS, [...users, newUser])
    window.localStorage.setItem(STORAGE_KEYS.SESSION_USER_ID, newUser.id)
    return { user: newUser, camp: linkedCamp }
  },

  logout(): void {
    window.localStorage.removeItem(STORAGE_KEYS.SESSION_USER_ID)
  },

  getCampReport(campId: string): CampReport {
    ensureSeeded()
    const reports = readJson<Record<string, CampReport>>(
      STORAGE_KEYS.REPORTS,
      SEED_REPORTS,
    )
    if (!reports[campId]) {
      const empty = createEmptyCampReport(campId)
      reports[campId] = empty
      writeJson(STORAGE_KEYS.REPORTS, reports)
      return empty
    }
    return normalizeReport(reports[campId])
  },

  saveCampReport(report: CampReport): CampReport {
    ensureSeeded()
    const reports = readJson<Record<string, CampReport>>(
      STORAGE_KEYS.REPORTS,
      SEED_REPORTS,
    )
    const nextReport = normalizeReport({
      ...report,
      updatedAt: new Date().toISOString(),
    })
    reports[report.campId] = nextReport
    writeJson(STORAGE_KEYS.REPORTS, reports)
    return nextReport
  },

  toggleMissionSelection(
    campId: string,
    missionId: string,
    editor: EditorAttribution,
  ): { report: CampReport; limitReached?: boolean } {
    const report = this.getCampReport(campId)
    if (report.status === 'VALIDE') {
      return { report }
    }

    const exists = report.selectedMissionIds.includes(missionId)
    if (exists) {
      const next = this.saveCampReport({
        ...report,
        selectedMissionIds: report.selectedMissionIds.filter(
          (id) => id !== missionId,
        ),
        lastEditedBy: editor,
      })
      return { report: next }
    }

    if (
      report.selectedMissionIds.length >= APP_CONFIG.RULES.TOTAL_REQUIRED_MISSIONS
    ) {
      return { report, limitReached: true }
    }

    const next = this.saveCampReport({
      ...report,
      selectedMissionIds: [...report.selectedMissionIds, missionId],
      lastEditedBy: editor,
    })
    return { report: next }
  },

  addCustomMission(
    campId: string,
    input: CustomMissionInput,
    editor: EditorAttribution,
    autoSelect = true,
  ): { report: CampReport; mission: Mission } {
    const report = this.getCampReport(campId)
    const mission: Mission = {
      id: `custom-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      moduleId: input.moduleId,
      title: input.title.trim(),
      description: input.description.trim(),
      isCustom: true,
      createdByUserId: editor.userId,
      createdByName: editor.fullName,
    }

    const canSelect =
      autoSelect &&
      report.status === 'EN_COURS' &&
      report.selectedMissionIds.length < APP_CONFIG.RULES.TOTAL_REQUIRED_MISSIONS

    const next = this.saveCampReport({
      ...report,
      customMissions: [...report.customMissions, mission],
      selectedMissionIds: canSelect
        ? [...report.selectedMissionIds, mission.id]
        : report.selectedMissionIds,
      lastEditedBy: editor,
    })

    return { report: next, mission }
  },

  deleteCustomMission(
    campId: string,
    missionId: string,
    editor: EditorAttribution,
  ): CampReport {
    const report = this.getCampReport(campId)
    if (report.status === 'VALIDE') return report
    return this.saveCampReport({
      ...report,
      customMissions: report.customMissions.filter((m) => m.id !== missionId),
      selectedMissionIds: report.selectedMissionIds.filter(
        (id) => id !== missionId,
      ),
      lastEditedBy: editor,
    })
  },

  submitCampReport(campId: string, editor: EditorAttribution): CampReport {
    const report = this.getCampReport(campId)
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

    return this.saveCampReport({
      ...report,
      status: 'VALIDE',
      progress: initialProgress,
      missionReviews: initialReviews,
      lastEditedBy: editor,
      submittedBy: editor,
      submittedAt: new Date().toISOString(),
    })
  },

  submitMissionProgressProposal(
    campId: string,
    missionId: string,
    payload: {
      proposedPercent: number
      proofs: ProofFile[]
      cdcNote?: string
    },
    editor: EditorAttribution,
  ): { report?: CampReport; error?: string } {
    if (!payload.proofs || payload.proofs.length === 0) {
      return {
        error:
          'Vous devez ajouter au moins une photo, une vidéo ou un fichier justificatif pour proposer un avancement.',
      }
    }

    const report = this.getCampReport(campId)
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
      submittedByName: editor.fullName,
      submittedAt: new Date().toISOString(),
    }

    const next = this.saveCampReport({
      ...report,
      lastEditedBy: editor,
      missionReviews: {
        ...report.missionReviews,
        [missionId]: updatedEntry,
      },
    })

    return { report: next }
  },

  reviewMissionProgressByQg(
    campId: string,
    missionId: string,
    payload: {
      validatedPercent: number
      qgFeedback?: string
    },
  ): CampReport {
    const report = this.getCampReport(campId)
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

    return this.saveCampReport({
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

  /**
   * Attribue ou retire le Label Éco QG à un camp (gagnant unique de sa branche).
   * Règle : 1 gagnant labélisé Éco en BC + 1 gagnant labélisé Éco en BM (soit 2 camps au total).
   * Lorsqu'un camp est labélisé Éco par le QG, tous ses animateurs et son CDC
   * débloquent l'écusson « Nevet 2026 ».
   */
  toggleCampEcoLabel(campId: string): CampReport {
    ensureSeeded()
    const targetCamp = this.getCampById(campId)
    const report = this.getCampReport(campId)
    const nextLabeled = !report.ecoLabeled

    if (nextLabeled && targetCamp) {
      const camps = this.getCamps()
      const reports = readJson<Record<string, CampReport>>(
        STORAGE_KEYS.REPORTS,
        SEED_REPORTS,
      )
      let changedOthers = false
      for (const other of camps) {
        if (other.id !== campId && other.branch === targetCamp.branch) {
          const otherReport = reports[other.id]
          if (otherReport?.ecoLabeled) {
            reports[other.id] = {
              ...otherReport,
              ecoLabeled: false,
              ecoLabeledAt: undefined,
              ecoLabelYear: undefined,
            }
            changedOthers = true
          }
        }
      }
      if (changedOthers) {
        writeJson(STORAGE_KEYS.REPORTS, reports)
      }
    }

    return this.saveCampReport({
      ...report,
      ecoLabeled: nextLabeled,
      ecoLabeledAt: nextLabeled ? new Date().toISOString() : undefined,
      ecoLabelYear: nextLabeled ? COMPETITION_SEASON_YEAR : undefined,
    })
  },

  resetReportToBeforeCamp(
    campId: string,
    editor: EditorAttribution,
  ): CampReport {
    return this.saveCampReport(createEmptyCampReport(campId, editor))
  },

  getAllCampReports(): CampWithReport[] {
    ensureSeeded()
    const camps = this.getCamps()
    const users = this.getUsers()
    return camps.map((camp) => {
      const members = users.filter((u) => u.campId === camp.id)
      const cdc = members.find((u) => u.role_scout === 'CDC') ?? members[0]
      const report = this.getCampReport(camp.id)
      return {
        camp,
        members,
        cdc,
        report,
        resolvedMissions: resolveReportMissions(report),
        overallProgress: calculateOverallProgress(report),
        pendingReviewsCount: countPendingReviews(report),
      }
    })
  },

  resetDemoData(): void {
    window.localStorage.removeItem(STORAGE_KEYS.SEEDED)
    window.localStorage.removeItem(STORAGE_KEYS.CAMPS)
    window.localStorage.removeItem(STORAGE_KEYS.USERS)
    window.localStorage.removeItem(STORAGE_KEYS.REPORTS)
    window.localStorage.removeItem(STORAGE_KEYS.SESSION_USER_ID)
    ensureSeeded()
  },
}
