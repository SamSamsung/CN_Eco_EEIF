import { AnimatePresence, motion } from 'framer-motion'
import {
  Award,
  CheckCircle2,
  Clock,
  Download,
  Eye,
  FileText,
  Leaf,
  Paperclip,
  Play,
  Printer,
  RefreshCw,
  Search,
  ShieldCheck,
  Sparkles,
  Tent,
  Trophy,
  Users,
  Video,
  X,
} from 'lucide-react'
import React, { useEffect, useMemo, useState } from 'react'
import { APP_CONFIG } from '../config'
import { useApp } from '../context/appContextDef'
import { MODULE_MAP, MODULES } from '../data/missions'
import {
  COMPETITION_SEASON_YEAR,
  getMissionReviewEntry,
} from '../services/db'
import type {
  CampWithReport,
  Mission,
  MissionProgressEntry,
  ProofFile,
} from '../types'
import { isImageProof, isVideoProof } from '../utils/fileProof'
import { MissionBadgeArt } from './MissionBadgeArt'
import { ModuleIcon } from './ModuleIcon'
import { ProofLightboxModal } from './ProofLightboxModal'

type StatusFilter = 'ALL' | 'PENDING_REVIEWS' | 'VALIDE' | 'EN_COURS'

function formatDateFr(iso?: string): string {
  if (!iso) return '—'
  try {
    return new Date(iso).toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  } catch {
    return iso
  }
}

function downloadFile(filename: string, content: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}

function buildMarkdownExport(entry: CampWithReport): string {
  const branchName =
    entry.camp.branch === 'BC' ? 'Branche Cadette' : 'Branche Moyenne'
  const teamText = entry.members
    .map(
      (m) =>
        `${m.prenom} ${m.nom} (${m.role_scout === 'CDC' ? 'CDC' : 'Animateur'})`,
    )
    .join(', ')

  const lines: string[] = [
    `# Compte rendu ${APP_CONFIG.APP_NAME} — Camp ${entry.camp.code} (${APP_CONFIG.ORGANIZATION_SHORT})`,
    '',
    `- **Camp** : ${entry.camp.code} — ${branchName}`,
    `- **Groupe Local** : ${entry.camp.groupeLocal ?? 'Non renseigné'}`,
    `- **Équipe du camp** : ${teamText || 'Aucun membre enregistré'}`,
    `- **Statut** : ${entry.report.status === 'VALIDE' ? 'Validé' : 'En cours'}`,
    `- **Avancement global validé QG** : ${entry.overallProgress}%`,
    `- **Demandes en attente QG** : ${entry.pendingReviewsCount}`,
    `- **Date de validation** : ${formatDateFr(entry.report.submittedAt)}`,
    '',
    `## Missions sélectionnées (${entry.resolvedMissions.length}/${APP_CONFIG.RULES.TOTAL_REQUIRED_MISSIONS})`,
    '',
  ]

  for (const mod of MODULES) {
    const modMissions = entry.resolvedMissions.filter(
      (m) => m.moduleId === mod.id,
    )
    if (modMissions.length === 0) continue
    lines.push(`### ${mod.label}`)
    for (const m of modMissions) {
      const rev = getMissionReviewEntry(entry.report, m.id)
      const tag = m.isCustom ? ' [Mission personnalisée]' : ''
      const statusLabel =
        rev.validationStatus === 'VALIDEE'
          ? 'Validée par le QG'
          : rev.validationStatus === 'EN_ATTENTE'
            ? `En attente de validation (proposé : ${rev.proposedPercent ?? 0}%)`
            : 'Non démarrée'
      lines.push(
        `- **${m.title}**${tag} — Validé QG : **${rev.validatedPercent}%** · _${statusLabel}_ (${rev.proofs.length} justificatif(s))`,
      )
      lines.push(`  ${m.description}`)
      if (rev.qgFeedback) {
        lines.push(`  > Retour QG : ${rev.qgFeedback}`)
      }
    }
    lines.push('')
  }

  return lines.join('\n')
}

interface QgMissionReviewCardProps {
  campId: string
  mission: Mission
  review: MissionProgressEntry
  canReview: boolean
  onReview: (
    campId: string,
    missionId: string,
    payload: { validatedPercent: number; qgFeedback?: string },
  ) => void
  onPreviewProof: (proof: ProofFile) => void
}

function QgMissionReviewCard({
  campId,
  mission,
  review,
  canReview,
  onReview,
  onPreviewProof,
}: QgMissionReviewCardProps) {
  const mod = MODULE_MAP[mission.moduleId]
  const isPending = review.validationStatus === 'EN_ATTENTE'

  const defaultDecision =
    isPending && typeof review.proposedPercent === 'number'
      ? review.proposedPercent
      : review.validatedPercent

  const [decisionPercent, setDecisionPercent] =
    useState<number>(defaultDecision)
  const [feedback, setFeedback] = useState<string>(review.qgFeedback ?? '')

  const isAdjustedFromProposal =
    typeof review.proposedPercent === 'number' &&
    decisionPercent !== review.proposedPercent

  const handleValidate = (e: React.FormEvent) => {
    e.preventDefault()
    onReview(campId, mission.id, {
      validatedPercent: decisionPercent,
      qgFeedback: feedback,
    })
  }

  return (
    <div
      id={`qg-mission-card-${mission.id}`}
      className={`flex flex-col justify-between rounded-xl border p-4 ${
        isPending
          ? 'border-[#ff7f00] bg-[#fffaf3]'
          : 'border-[#e2e4ec] bg-[#f6f7fb]/75'
      }`}
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span
            className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-heading text-[10px] font-bold"
            style={{
              backgroundColor: mod.softBgHex,
              color: mod.textHex,
            }}
          >
            <ModuleIcon name={mod.iconName} className="h-3 w-3" />
            {mod.label}
          </span>

          <div className="flex flex-wrap items-center gap-1.5">
            {mission.isCustom && (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#fff3e6] px-2 py-0.5 font-heading text-[10px] font-bold text-[#9a4800]">
                <Sparkles className="h-2.5 w-2.5 text-[#ff7f00]" />
                Personnalisée
              </span>
            )}

            {review.validationStatus === 'EN_ATTENTE' && (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#ff7f00] px-2 py-0.5 font-heading text-[10px] font-bold text-[#1c1f2a]">
                <Clock className="h-2.5 w-2.5" />
                En attente ({review.proposedPercent ?? 0}%)
              </span>
            )}

            {review.validationStatus === 'VALIDEE' && (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 font-heading text-[10px] font-bold text-emerald-800">
                <ShieldCheck className="h-2.5 w-2.5" />
                Validée QG ({review.validatedPercent}%)
              </span>
            )}
          </div>
        </div>

        <div className="mt-2.5 flex items-start gap-2.5">
          <MissionBadgeArt
            missionId={mission.id}
            moduleId={mission.moduleId}
            isCustom={mission.isCustom}
            size="sm"
          />
          <div className="min-w-0 flex-1">
            <h3 className="font-heading text-sm font-bold text-[#1c1f2a]">
              {mission.title}
            </h3>
            <p className="mt-0.5 text-xs text-[#5a5f70]">
              {mission.description}
            </p>
          </div>
        </div>

        {/* Note équipe + preuves uploadées */}
        {(review.cdcNote || review.submittedByName) && (
          <p className="mt-2 rounded-lg bg-white/80 px-2.5 py-1.5 text-xs text-[#1c1f2a] ring-1 ring-[#e2e4ec]">
            <strong className="font-heading text-[#002798]">
              {review.submittedByName
                ? `Envoyé par ${review.submittedByName} :`
                : 'Note camp :'}
            </strong>{' '}
            {review.cdcNote ? `« ${review.cdcNote} »` : 'Justificatif transmis'}
          </p>
        )}

        {review.proofs.length > 0 && (
          <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#5a5f70]">
              <Paperclip className="h-3 w-3" />
              Preuves ({review.proofs.length}) :
            </span>
            {review.proofs.map((proof) => {
              const isImg = Boolean(isImageProof(proof) && proof.dataUrl)
              const isVid = isVideoProof(proof)
              return (
                <button
                  key={proof.id}
                  type="button"
                  onClick={() => onPreviewProof(proof)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#e2e4ec] bg-white px-2 py-1 text-[11px] font-semibold text-[#002798] transition-colors hover:border-[#002798]"
                >
                  {isVid ? (
                    proof.thumbnailUrl ? (
                      <span className="relative h-5 w-7 overflow-hidden rounded bg-black">
                        <img
                          src={proof.thumbnailUrl}
                          alt={proof.name}
                          className="h-full w-full object-cover opacity-80"
                        />
                        <Play className="absolute inset-0 m-auto h-2.5 w-2.5 fill-white text-white" />
                      </span>
                    ) : (
                      <Video className="h-3.5 w-3.5 text-[#ff7f00]" />
                    )
                  ) : isImg ? (
                    <img
                      src={proof.dataUrl}
                      alt={proof.name}
                      className="h-5 w-7 rounded object-cover"
                    />
                  ) : (
                    <FileText className="h-3.5 w-3.5" />
                  )}
                  <span className="max-w-[125px] truncate">{proof.name}</span>
                </button>
              )
            })}
          </div>
        )}
      </div>

      {/* Panneau de décision & ajustement QG */}
      {canReview && (
        <form
          onSubmit={handleValidate}
          className="mt-3.5 space-y-2.5 border-t border-[#e2e4ec] pt-3"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-heading font-semibold text-[#1c1f2a]">
              {isPending
                ? `Proposé camp : ${review.proposedPercent ?? 0}% · Décision QG :`
                : 'Décision / ajustement QG :'}
            </span>
            <div className="flex items-center gap-1.5">
              <input
                id={`qg-input-percent-${mission.id}`}
                type="number"
                min={0}
                max={100}
                step={5}
                value={decisionPercent}
                onChange={(e) =>
                  setDecisionPercent(
                    Math.max(0, Math.min(100, Number(e.target.value) || 0)),
                  )
                }
                aria-label={`Pourcentage validé par le QG pour ${mission.title}`}
                className="w-16 rounded-md border border-[#767d93]/60 bg-white px-2 py-1 text-right font-heading text-xs font-extrabold text-[#002798] tabular-nums outline-none focus:border-[#002798]"
              />
              <span className="font-heading text-xs font-bold text-[#002798]">
                %
              </span>
            </div>
          </div>

          <input
            id={`qg-slider-${mission.id}`}
            type="range"
            min={0}
            max={100}
            step={5}
            value={decisionPercent}
            onChange={(e) => setDecisionPercent(Number(e.target.value))}
            className="ei-slider w-full"
            style={
              {
                '--slider-accent': '#002798',
                background: `linear-gradient(to right, #002798 0%, #002798 ${decisionPercent}%, #dde1ec ${decisionPercent}%, #dde1ec 100%)`,
              } as React.CSSProperties
            }
          />

          <input
            id={`qg-feedback-${mission.id}`}
            type="text"
            maxLength={200}
            placeholder="Commentaire QG (ex. Bien progressé, validé à 40 % en attendant la suite)"
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
            className="w-full rounded-md border border-[#e2e4ec] bg-white px-2.5 py-1.5 text-xs outline-none focus:border-[#002798]"
          />

          <div className="flex flex-wrap items-center justify-between gap-2">
            {isPending && isAdjustedFromProposal ? (
              <span className="text-[11px] font-semibold text-[#9a4800]">
                Ajusté : {review.proposedPercent}% → {decisionPercent}%
              </span>
            ) : (
              <span className="text-[11px] text-[#5a5f70]">
                Actuel : {review.validatedPercent}%
              </span>
            )}

            <button
              type="submit"
              id={`btn-qg-validate-${mission.id}`}
              className={`ei-btn px-3 py-1.5 text-xs ${
                isPending ? 'ei-btn--accent' : 'ei-btn--primaire'
              }`}
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              {isPending && isAdjustedFromProposal
                ? `Valider à ${decisionPercent}% (ajusté)`
                : `Valider à ${decisionPercent}%`}
            </button>
          </div>
        </form>
      )}
    </div>
  )
}

export function QgDashboardPage() {
  const {
    allCampReports,
    refreshQgData,
    reviewMissionByQg,
    toggleCampEcoLabel,
    openLeaderboard,
    notify,
  } = useApp()
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('ALL')
  const [previewEntry, setPreviewEntry] = useState<CampWithReport | null>(null)
  const [expandedCampId, setExpandedCampId] = useState<string | null>(null)
  const [previewProof, setPreviewProof] = useState<ProofFile | null>(null)

  useEffect(() => {
    refreshQgData()
  }, [refreshQgData])

  const stats = useMemo(() => {
    const total = allCampReports.length
    const validated = allCampReports.filter(
      (c) => c.report.status === 'VALIDE',
    ).length
    const pendingReviewsTotal = allCampReports.reduce(
      (sum, c) => sum + c.pendingReviewsCount,
      0,
    )
    const validatedEntries = allCampReports.filter(
      (c) => c.report.status === 'VALIDE',
    )
    const avgProgress =
      validatedEntries.length > 0
        ? Math.round(
            validatedEntries.reduce((sum, c) => sum + c.overallProgress, 0) /
              validatedEntries.length,
          )
        : 0
    return { total, validated, pendingReviewsTotal, avgProgress }
  }, [allCampReports])

  const filteredReports = useMemo(() => {
    return allCampReports.filter((entry) => {
      if (
        statusFilter === 'PENDING_REVIEWS' &&
        entry.pendingReviewsCount === 0
      ) {
        return false
      }
      if (
        (statusFilter === 'VALIDE' || statusFilter === 'EN_COURS') &&
        entry.report.status !== statusFilter
      ) {
        return false
      }
      if (!search.trim()) return true
      const q = search.toLowerCase()
      const memberMatch = entry.members.some(
        (m) =>
          m.prenom.toLowerCase().includes(q) ||
          m.nom.toLowerCase().includes(q) ||
          m.email.toLowerCase().includes(q),
      )
      return (
        entry.camp.code.toLowerCase().includes(q) ||
        (entry.camp.groupeLocal ?? '').toLowerCase().includes(q) ||
        memberMatch
      )
    })
  }, [allCampReports, search, statusFilter])

  const handleExportJson = (entry: CampWithReport) => {
    const payload = {
      application: APP_CONFIG.APP_NAME,
      organisation: APP_CONFIG.ORGANIZATION_SHORT,
      camp: {
        id: entry.camp.id,
        code: entry.camp.code,
        branche: entry.camp.branch,
        groupeLocal: entry.camp.groupeLocal ?? null,
      },
      equipe: entry.members.map((m) => ({
        prenom: m.prenom,
        nom: m.nom,
        email: m.email,
        passeportEiId: m.passeportEiId,
        role: m.role_scout,
      })),
      statut: entry.report.status,
      avancementGlobalValidePourcent: entry.overallProgress,
      demandesEnAttente: entry.pendingReviewsCount,
      valideLe: entry.report.submittedAt ?? null,
      missions: entry.resolvedMissions.map((m) => {
        const rev = getMissionReviewEntry(entry.report, m.id)
        return {
          id: m.id,
          module: MODULE_MAP[m.moduleId].label,
          titre: m.title,
          description: m.description,
          personnalisee: Boolean(m.isCustom),
          statutValidation: rev.validationStatus,
          proposeParCampPourcent: rev.proposedPercent ?? null,
          valideParQgPourcent: rev.validatedPercent,
          soumisPar: rev.submittedByName ?? null,
          nombreJustificatifs: rev.proofs.length,
          commentaireQg: rev.qgFeedback ?? null,
        }
      }),
    }
    const slug = entry.camp.code.toLowerCase().replace(/[^a-z0-9]+/g, '-')
    downloadFile(
      `compte-rendu-cn-eco-${slug}.json`,
      JSON.stringify(payload, null, 2),
      'application/json;charset=utf-8',
    )
    notify(`Compte rendu JSON du camp ${entry.camp.code} téléchargé.`, 'success')
  }

  const handleExportMarkdown = (entry: CampWithReport) => {
    const slug = entry.camp.code.toLowerCase().replace(/[^a-z0-9]+/g, '-')
    downloadFile(
      `compte-rendu-cn-eco-${slug}.md`,
      buildMarkdownExport(entry),
      'text/markdown;charset=utf-8',
    )
    notify(
      `Synthèse Markdown du camp ${entry.camp.code} téléchargée.`,
      'success',
    )
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      {/* En-tête Vue QG */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-heading text-xs font-bold tracking-widest text-[#b25400] uppercase">
            Centre National · Administration QG
          </p>
          <h1 className="ei-section-title mt-1 text-2xl sm:text-3xl">
            Tableau de bord national des camps (BC / BM)
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-[#5a5f70]">
            Suivez les dossiers partagés de chaque camp, consultez les preuves
            photo/vidéo/fichiers envoyées par les équipes d’animation et validez
            ou ajustez librement le pourcentage retenu par le QG.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
          <button
            type="button"
            id="btn-qg-open-leaderboard"
            onClick={openLeaderboard}
            className="ei-btn ei-btn--accent px-4 py-2 text-xs"
          >
            <Trophy className="h-3.5 w-3.5" />
            Classement BC / BM
          </button>
          <button
            type="button"
            id="btn-qg-refresh"
            onClick={() => {
              refreshQgData()
              notify('Données QG actualisées.', 'info')
            }}
            className="ei-btn ei-btn--secondaire px-4 py-2 text-xs"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Actualiser
          </button>
        </div>
      </div>

      {/* KPIs nationaux */}
      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="ei-card overflow-hidden">
          <div className="h-[4px] bg-[#002798]" />
          <div className="p-5">
            <div className="flex items-center justify-between text-xs font-semibold text-[#5a5f70]">
              <span>Camps inscrits (BC / BM)</span>
              <Tent className="h-4 w-4 text-[#002798]" />
            </div>
            <p className="mt-2 font-heading text-3xl font-bold text-[#002798] tabular-nums">
              {stats.total}
            </p>
          </div>
        </div>

        <div className="ei-card overflow-hidden">
          <div className="h-[4px] bg-[#ff7f00]" />
          <div className="p-5">
            <div className="flex items-center justify-between text-xs font-semibold text-[#5a5f70]">
              <span>Preuves à valider</span>
              <Clock className="h-4 w-4 text-[#ff7f00]" />
            </div>
            <p
              id="qg-pending-kpi"
              className="mt-2 font-heading text-3xl font-bold text-[#b25400] tabular-nums"
            >
              {stats.pendingReviewsTotal}
            </p>
          </div>
        </div>

        <div className="ei-card overflow-hidden">
          <div className="h-[4px] bg-emerald-600" />
          <div className="p-5">
            <div className="flex items-center justify-between text-xs font-semibold text-[#5a5f70]">
              <span>Camps validés</span>
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            </div>
            <p className="mt-2 font-heading text-3xl font-bold text-emerald-700 tabular-nums">
              {stats.validated}
              <span className="ml-1 text-sm font-semibold text-[#5a5f70]">
                / {stats.total}
              </span>
            </p>
          </div>
        </div>

        <div className="ei-card overflow-hidden">
          <div className="h-[4px] bg-[#002798]" />
          <div className="p-5">
            <div className="flex items-center justify-between text-xs font-semibold text-[#5a5f70]">
              <span>Avancement moyen QG</span>
              <FileText className="h-4 w-4 text-[#002798]" />
            </div>
            <p className="mt-2 font-heading text-3xl font-bold text-[#1c1f2a] tabular-nums">
              {stats.avgProgress}%
            </p>
          </div>
        </div>
      </div>

      {/* Barre de recherche & filtres */}
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 sm:max-w-sm">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#5a5f70]" />
          <input
            type="search"
            id="qg-search-input"
            placeholder="Rechercher un camp (BC 1, BM 1), un animateur ou un GL…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-[8px] border border-[#e2e4ec] bg-white py-2.5 pr-3.5 pl-10 text-sm outline-none focus:border-[#002798] focus:ring-2 focus:ring-[#002798]/15"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              { id: 'ALL', label: 'Tous' },
              {
                id: 'PENDING_REVIEWS',
                label: `À valider (${stats.pendingReviewsTotal})`,
              },
              { id: 'VALIDE', label: 'Validés' },
              { id: 'EN_COURS', label: 'En cours' },
            ] as const
          ).map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setStatusFilter(f.id)}
              className={`rounded-full px-3.5 py-1.5 font-heading text-xs font-semibold transition-colors ${
                statusFilter === f.id
                  ? 'bg-[#002798] text-white'
                  : 'bg-white text-[#5a5f70] ring-1 ring-[#e2e4ec] hover:text-[#1c1f2a]'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Liste des camps */}
      <div className="space-y-4">
        {filteredReports.length === 0 ? (
          <div className="ei-card p-10 text-center text-sm text-[#5a5f70]">
            Aucun camp ne correspond à ce filtre.
          </div>
        ) : (
          filteredReports.map((entry) => {
            const isValidated = entry.report.status === 'VALIDE'
            const isExpanded = expandedCampId === entry.camp.id
            const customCount = entry.resolvedMissions.filter(
              (m) => m.isCustom,
            ).length

            const sortedMissions = [...entry.resolvedMissions].sort((a, b) => {
              const aPending =
                getMissionReviewEntry(entry.report, a.id).validationStatus ===
                'EN_ATTENTE'
                  ? 0
                  : 1
              const bPending =
                getMissionReviewEntry(entry.report, b.id).validationStatus ===
                'EN_ATTENTE'
                  ? 0
                  : 1
              return aPending - bPending
            })

            return (
              <motion.article
                key={entry.camp.id}
                id={`qg-camp-card-${entry.camp.id}`}
                layout
                className="ei-card overflow-hidden"
              >
                <div
                  className="h-[4px] w-full"
                  style={{
                    backgroundColor:
                      entry.pendingReviewsCount > 0
                        ? '#ff7f00'
                        : isValidated
                          ? '#15803d'
                          : '#767d93',
                  }}
                />
                <div className="p-5 sm:p-6">
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                    {/* Identité Camp + équipe */}
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#002798] px-2.5 py-1 font-heading text-sm font-extrabold text-white">
                          <Tent className="h-3.5 w-3.5 text-[#ff7f00]" />
                          {entry.camp.code}
                        </span>
                        <h2 className="font-heading text-base font-bold text-[#1c1f2a]">
                          {entry.camp.branch === 'BC'
                            ? 'Branche Cadette'
                            : 'Branche Moyenne'}
                          {entry.camp.groupeLocal
                            ? ` · ${entry.camp.groupeLocal}`
                            : ''}
                        </h2>

                        {isValidated ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 font-heading text-xs font-bold text-emerald-800">
                            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                            Validé
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#eef0f8] px-2.5 py-0.5 font-heading text-xs font-bold text-[#5a5f70]">
                            <Clock className="h-3.5 w-3.5" />
                            En cours ({entry.resolvedMissions.length}/10)
                          </span>
                        )}

                        {entry.pendingReviewsCount > 0 && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#ff7f00] px-2.5 py-0.5 font-heading text-xs font-bold text-[#1c1f2a]">
                            <Clock className="h-3 w-3" />
                            {entry.pendingReviewsCount} à valider
                          </span>
                        )}

                        {entry.report.ecoLabeled && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 font-heading text-xs font-bold text-emerald-800">
                            <Leaf className="h-3 w-3 text-emerald-600" />
                            Labélisé Éco · Routard{' '}
                            {entry.report.ecoLabelYear ??
                              COMPETITION_SEASON_YEAR}
                          </span>
                        )}

                        {customCount > 0 && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#e8ecfa] px-2.5 py-0.5 font-heading text-[11px] font-bold text-[#002798]">
                            <Sparkles className="h-3 w-3 text-[#ff7f00]" />
                            {customCount} perso
                          </span>
                        )}
                      </div>

                      <p className="mt-1.5 flex flex-wrap items-center gap-1.5 text-xs text-[#5a5f70]">
                        <Users className="h-3.5 w-3.5 text-[#002798]" />
                        <span>
                          Équipe ({entry.members.length}) :{' '}
                          {entry.members
                            .map(
                              (m) =>
                                `${m.prenom} ${m.nom} (${m.role_scout === 'CDC' ? 'CDC' : 'Anim'})`,
                            )
                            .join(', ') || 'Aucun membre'}
                        </span>
                      </p>
                    </div>

                    {/* Barre d'avancement global validé QG (note / 100) */}
                    <div className="w-full lg:w-64">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-heading font-semibold text-[#5a5f70]">
                          Note globale · QG
                        </span>
                        <span
                          id={`qg-camp-progress-${entry.camp.id}`}
                          className="font-heading font-extrabold text-[#002798] tabular-nums"
                        >
                          {entry.overallProgress} / 100
                        </span>
                      </div>
                      <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-[#eef0f8]">
                        <div
                          className="h-full rounded-full transition-all duration-500"
                          style={{
                            width: `${entry.overallProgress}%`,
                            backgroundColor: entry.report.ecoLabeled
                              ? '#15803d'
                              : '#002798',
                          }}
                        />
                      </div>
                    </div>

                    {/* Actions QG */}
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        id={`btn-qg-label-${entry.camp.id}`}
                        onClick={() => toggleCampEcoLabel(entry.camp.id)}
                        className={`ei-btn px-3 py-2 text-xs ${
                          entry.report.ecoLabeled
                            ? 'ei-btn--secondaire'
                            : 'bg-emerald-700 text-white hover:bg-emerald-800'
                        }`}
                        title="Attribuer ou retirer le Label Éco QG et l'écusson Routard 2026"
                      >
                        <Award className="h-3.5 w-3.5" />
                        {entry.report.ecoLabeled
                          ? 'Retirer Label Éco'
                          : 'Labéliser Éco'}
                      </button>
                      <button
                        type="button"
                        id={`btn-qg-expand-${entry.camp.id}`}
                        onClick={() =>
                          setExpandedCampId(isExpanded ? null : entry.camp.id)
                        }
                        className={`ei-btn px-3.5 py-2 text-xs ${
                          entry.pendingReviewsCount > 0 && !isExpanded
                            ? 'ei-btn--accent'
                            : 'ei-btn--secondaire'
                        }`}
                      >
                        {isExpanded
                          ? 'Masquer les missions'
                          : entry.pendingReviewsCount > 0
                            ? `Examiner (${entry.pendingReviewsCount} à valider)`
                            : `Gérer les ${entry.resolvedMissions.length} missions`}
                      </button>
                      <button
                        type="button"
                        onClick={() => setPreviewEntry(entry)}
                        className="ei-btn ei-btn--primaire px-3.5 py-2 text-xs"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        Aperçu
                      </button>
                      <button
                        type="button"
                        onClick={() => handleExportJson(entry)}
                        className="ei-btn ei-btn--secondaire px-3.5 py-2 text-xs"
                        title="Exporter le compte rendu au format JSON"
                      >
                        <Download className="h-3.5 w-3.5" />
                        Export
                      </button>
                    </div>
                  </div>

                  {/* Résumé détaillé + validation QG dépliable */}
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="mt-5 border-t border-[#e2e4ec] pt-5">
                          {sortedMissions.length === 0 ? (
                            <p className="text-sm text-[#5a5f70]">
                              Aucune mission sélectionnée pour le moment pour ce
                              camp.
                            </p>
                          ) : (
                            <div className="grid gap-4 md:grid-cols-2">
                              {sortedMissions.map((mission) => {
                                const rev = getMissionReviewEntry(
                                  entry.report,
                                  mission.id,
                                )
                                return (
                                  <QgMissionReviewCard
                                    key={`${mission.id}-${rev.submittedAt ?? ''}-${rev.reviewedAt ?? ''}`}
                                    campId={entry.camp.id}
                                    mission={mission}
                                    review={rev}
                                    canReview={isValidated}
                                    onReview={reviewMissionByQg}
                                    onPreviewProof={setPreviewProof}
                                  />
                                )
                              })}
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.article>
            )
          })
        )}
      </div>

      {/* Modale d'aperçu d'une preuve photo / vidéo / document */}
      <ProofLightboxModal
        proof={previewProof}
        onClose={() => setPreviewProof(null)}
      />

      {/* Modale d'aperçu & export du compte rendu du Camp */}
      <AnimatePresence>
        {previewEntry && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="qg-preview-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setPreviewEntry(null)}
              className="fixed inset-0 bg-[#1c1f2a]/50 backdrop-blur-[2px]"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25 }}
              className="relative z-10 flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-[14px] bg-white shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4 bg-[#002798] px-6 py-5 text-white">
                <div>
                  <p className="font-heading text-[11px] font-bold tracking-widest text-[#ff7f00] uppercase">
                    Compte rendu Camp · {APP_CONFIG.APP_NAME}
                  </p>
                  <h2
                    id="qg-preview-title"
                    className="mt-0.5 font-heading text-xl font-bold"
                  >
                    Camp {previewEntry.camp.code} —{' '}
                    {previewEntry.camp.branch === 'BC'
                      ? 'Branche Cadette'
                      : 'Branche Moyenne'}
                  </h2>
                  <p className="mt-0.5 text-xs text-white/80">
                    {previewEntry.camp.groupeLocal
                      ? `${previewEntry.camp.groupeLocal} · `
                      : ''}
                    Équipe :{' '}
                    {previewEntry.members
                      .map((m) => `${m.prenom} ${m.nom}`)
                      .join(', ')}{' '}
                    ·{' '}
                    {previewEntry.report.status === 'VALIDE'
                      ? `Validé le ${formatDateFr(previewEntry.report.submittedAt)}`
                      : 'En cours de sélection'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setPreviewEntry(null)}
                  className="rounded-lg p-1.5 text-white/80 hover:bg-white/12 hover:text-white"
                  aria-label="Fermer l'aperçu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6">
                <div className="mb-5 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#e2e4ec] bg-[#f6f7fb] p-4">
                  <div>
                    <p className="text-xs font-semibold text-[#5a5f70]">
                      Missions sélectionnées
                    </p>
                    <p className="font-heading text-xl font-bold text-[#002798]">
                      {previewEntry.resolvedMissions.length} /{' '}
                      {APP_CONFIG.RULES.TOTAL_REQUIRED_MISSIONS}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#5a5f70]">
                      Avancement validé QG
                    </p>
                    <p className="font-heading text-xl font-bold text-[#1c1f2a]">
                      {previewEntry.overallProgress}%
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#5a5f70]">
                      En attente QG
                    </p>
                    <p className="font-heading text-xl font-bold text-[#b25400]">
                      {previewEntry.pendingReviewsCount}
                    </p>
                  </div>
                </div>

                {previewEntry.resolvedMissions.length === 0 ? (
                  <p className="py-6 text-center text-sm text-[#5a5f70]">
                    Ce camp n’a pas encore sélectionné de mission.
                  </p>
                ) : (
                  <div className="space-y-4">
                    {MODULES.map((mod) => {
                      const items = previewEntry.resolvedMissions.filter(
                        (m) => m.moduleId === mod.id,
                      )
                      if (items.length === 0) return null
                      return (
                        <div key={mod.id}>
                          <h3 className="mb-2 flex items-center gap-2 font-heading text-sm font-bold text-[#002798]">
                            <ModuleIcon
                              name={mod.iconName}
                              className="h-4 w-4"
                            />
                            {mod.label}
                          </h3>
                          <div className="space-y-2">
                            {items.map((m) => {
                              const rev = getMissionReviewEntry(
                                previewEntry.report,
                                m.id,
                              )
                              return (
                                <div
                                  key={m.id}
                                  className="rounded-lg border border-[#e2e4ec] p-3.5"
                                >
                                  <div className="flex items-start gap-2.5">
                                    <MissionBadgeArt
                                      missionId={m.id}
                                      moduleId={m.moduleId}
                                      isCustom={m.isCustom}
                                      size="sm"
                                    />
                                    <div className="min-w-0 flex-1">
                                      <div className="flex flex-wrap items-center justify-between gap-2">
                                        <div className="flex flex-wrap items-center gap-2">
                                          <span className="font-heading text-sm font-bold text-[#1c1f2a]">
                                            {m.title}
                                          </span>
                                          {m.isCustom && (
                                            <span className="inline-flex items-center gap-1 rounded-full bg-[#fff3e6] px-2 py-0.5 font-heading text-[10px] font-bold text-[#9a4800]">
                                              <Sparkles className="h-2.5 w-2.5 text-[#ff7f00]" />
                                              Personnalisée
                                            </span>
                                          )}
                                          {rev.validationStatus ===
                                            'EN_ATTENTE' && (
                                            <span className="rounded-full bg-[#fff3e6] px-2 py-0.5 font-heading text-[10px] font-bold text-[#9a4800]">
                                              En attente (
                                              {rev.proposedPercent ?? 0}%)
                                            </span>
                                          )}
                                          {rev.validationStatus ===
                                            'VALIDEE' && (
                                            <span className="rounded-full bg-emerald-50 px-2 py-0.5 font-heading text-[10px] font-bold text-emerald-800">
                                              Validée QG
                                            </span>
                                          )}
                                        </div>
                                        <span className="font-heading text-xs font-extrabold text-[#002798] tabular-nums">
                                          {rev.validatedPercent}%
                                        </span>
                                      </div>
                                      <p className="mt-1 text-xs text-[#5a5f70]">
                                        {m.description}
                                      </p>
                                      {rev.qgFeedback && (
                                        <p className="mt-1 text-[11px] font-medium text-emerald-800">
                                          Retour QG : « {rev.qgFeedback} »
                                        </p>
                                      )}
                                    </div>
                                  </div>
                                </div>
                              )
                            })}
                          </div>
                        </div>
                      )
                    })}
                  </div>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#e2e4ec] bg-[#f6f7fb] px-6 py-4">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="ei-btn ei-btn--secondaire px-3.5 py-2 text-xs"
                >
                  <Printer className="h-3.5 w-3.5" />
                  Imprimer
                </button>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleExportMarkdown(previewEntry)}
                    className="ei-btn ei-btn--secondaire px-3.5 py-2 text-xs"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Export Markdown (.md)
                  </button>
                  <button
                    type="button"
                    onClick={() => handleExportJson(previewEntry)}
                    className="ei-btn ei-btn--accent px-4 py-2 text-xs"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Export JSON
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}
