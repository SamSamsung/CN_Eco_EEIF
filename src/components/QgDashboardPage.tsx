import { AnimatePresence, motion } from 'framer-motion'
import {
  CheckCircle2,
  Clock,
  Download,
  Eye,
  FileText,
  Printer,
  RefreshCw,
  Search,
  Sparkles,
  Users,
  X,
} from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { APP_CONFIG } from '../config'
import { useApp } from '../context/appContextDef'
import { MODULE_MAP, MODULES } from '../data/missions'
import type { CdcWithReport } from '../types'
import { ModuleIcon } from './ModuleIcon'

type StatusFilter = 'ALL' | 'VALIDE' | 'EN_COURS'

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

function buildMarkdownExport(entry: CdcWithReport): string {
  const lines: string[] = [
    `# Compte rendu ${APP_CONFIG.APP_NAME} — ${APP_CONFIG.ORGANIZATION_SHORT}`,
    '',
    `- **Chef de Camp (CDC)** : ${entry.user.prenom} ${entry.user.nom}`,
    `- **Email** : ${entry.user.email}`,
    `- **Groupe Local / Camp** : ${entry.user.groupeLocal ?? 'Non renseigné'}`,
    `- **Statut** : ${entry.report.status === 'VALIDE' ? 'Validé' : 'En cours'}`,
    `- **Avancement global** : ${entry.overallProgress}%`,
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
      const pct = entry.report.progress[m.id] ?? 0
      const tag = m.isCustom ? ' [Mission personnalisée]' : ''
      lines.push(`- **${m.title}**${tag} — Avancement : **${pct}%**`)
      lines.push(`  ${m.description}`)
    }
    lines.push('')
  }

  return lines.join('\n')
}

export function QgDashboardPage() {
  const { allCdcReports, refreshQgData, notify } = useApp()
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('ALL')
  const [previewEntry, setPreviewEntry] = useState<CdcWithReport | null>(null)
  const [expandedUserId, setExpandedUserId] = useState<string | null>(null)

  useEffect(() => {
    refreshQgData()
  }, [refreshQgData])

  const stats = useMemo(() => {
    const total = allCdcReports.length
    const validated = allCdcReports.filter(
      (c) => c.report.status === 'VALIDE',
    ).length
    const customMissionsTotal = allCdcReports.reduce(
      (sum, c) =>
        sum + c.resolvedMissions.filter((m) => Boolean(m.isCustom)).length,
      0,
    )
    const validatedEntries = allCdcReports.filter(
      (c) => c.report.status === 'VALIDE',
    )
    const avgProgress =
      validatedEntries.length > 0
        ? Math.round(
            validatedEntries.reduce((sum, c) => sum + c.overallProgress, 0) /
              validatedEntries.length,
          )
        : 0
    return { total, validated, customMissionsTotal, avgProgress }
  }, [allCdcReports])

  const filteredReports = useMemo(() => {
    return allCdcReports.filter((entry) => {
      if (statusFilter !== 'ALL' && entry.report.status !== statusFilter) {
        return false
      }
      if (!search.trim()) return true
      const q = search.toLowerCase()
      return (
        entry.user.prenom.toLowerCase().includes(q) ||
        entry.user.nom.toLowerCase().includes(q) ||
        entry.user.email.toLowerCase().includes(q) ||
        (entry.user.groupeLocal ?? '').toLowerCase().includes(q)
      )
    })
  }, [allCdcReports, search, statusFilter])

  const handleExportJson = (entry: CdcWithReport) => {
    const payload = {
      application: APP_CONFIG.APP_NAME,
      organisation: APP_CONFIG.ORGANIZATION_SHORT,
      cdc: {
        id: entry.user.id,
        prenom: entry.user.prenom,
        nom: entry.user.nom,
        email: entry.user.email,
        groupeLocal: entry.user.groupeLocal ?? null,
      },
      statut: entry.report.status,
      avancementGlobalPourcent: entry.overallProgress,
      valideLe: entry.report.submittedAt ?? null,
      missions: entry.resolvedMissions.map((m) => ({
        id: m.id,
        module: MODULE_MAP[m.moduleId].label,
        titre: m.title,
        description: m.description,
        personnalisee: Boolean(m.isCustom),
        avancementPourcent: entry.report.progress[m.id] ?? 0,
      })),
    }
    const slug = `${entry.user.prenom}-${entry.user.nom}`
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
    downloadFile(
      `compte-rendu-cn-eco-${slug}.json`,
      JSON.stringify(payload, null, 2),
      'application/json;charset=utf-8',
    )
    notify(
      `Compte rendu JSON de ${entry.user.prenom} ${entry.user.nom} téléchargé.`,
      'success',
    )
  }

  const handleExportMarkdown = (entry: CdcWithReport) => {
    const slug = `${entry.user.prenom}-${entry.user.nom}`
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
    downloadFile(
      `compte-rendu-cn-eco-${slug}.md`,
      buildMarkdownExport(entry),
      'text/markdown;charset=utf-8',
    )
    notify(
      `Synthèse Markdown de ${entry.user.prenom} ${entry.user.nom} téléchargée.`,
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
            Tableau de bord national des Chefs de Camp
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-[#5a5f70]">
            Suivez en temps réel l’avancement des formulaires « Avant le camp »,
            les missions personnalisées et les jauges terrain « Après le camp »
            de chaque CDC.
          </p>
        </div>

        <button
          type="button"
          id="btn-qg-refresh"
          onClick={() => {
            refreshQgData()
            notify('Données QG actualisées.', 'info')
          }}
          className="ei-btn ei-btn--secondaire self-start px-4 py-2 text-xs sm:self-auto"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          Actualiser
        </button>
      </div>

      {/* KPIs nationaux */}
      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="ei-card overflow-hidden">
          <div className="h-[4px] bg-[#002798]" />
          <div className="p-5">
            <div className="flex items-center justify-between text-xs font-semibold text-[#5a5f70]">
              <span>CDC inscrits</span>
              <Users className="h-4 w-4 text-[#002798]" />
            </div>
            <p className="mt-2 font-heading text-3xl font-bold text-[#002798] tabular-nums">
              {stats.total}
            </p>
          </div>
        </div>

        <div className="ei-card overflow-hidden">
          <div className="h-[4px] bg-emerald-600" />
          <div className="p-5">
            <div className="flex items-center justify-between text-xs font-semibold text-[#5a5f70]">
              <span>Formulaires validés</span>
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
          <div className="h-[4px] bg-[#ff7f00]" />
          <div className="p-5">
            <div className="flex items-center justify-between text-xs font-semibold text-[#5a5f70]">
              <span>Avancement moyen</span>
              <FileText className="h-4 w-4 text-[#ff7f00]" />
            </div>
            <p className="mt-2 font-heading text-3xl font-bold text-[#1c1f2a] tabular-nums">
              {stats.avgProgress}%
            </p>
          </div>
        </div>

        <div className="ei-card overflow-hidden">
          <div className="h-[4px] bg-[#002798]" />
          <div className="p-5">
            <div className="flex items-center justify-between text-xs font-semibold text-[#5a5f70]">
              <span>Missions personnalisées</span>
              <Sparkles className="h-4 w-4 text-[#ff7f00]" />
            </div>
            <p className="mt-2 font-heading text-3xl font-bold text-[#002798] tabular-nums">
              {stats.customMissionsTotal}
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
            placeholder="Rechercher un CDC, un email ou un GL…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-[8px] border border-[#e2e4ec] bg-white py-2.5 pr-3.5 pl-10 text-sm outline-none focus:border-[#002798] focus:ring-2 focus:ring-[#002798]/15"
          />
        </div>

        <div className="flex items-center gap-1.5">
          {(
            [
              { id: 'ALL', label: 'Tous' },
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

      {/* Liste des CDC */}
      <div className="space-y-4">
        {filteredReports.length === 0 ? (
          <div className="ei-card p-10 text-center text-sm text-[#5a5f70]">
            Aucun Chef de Camp ne correspond à votre recherche.
          </div>
        ) : (
          filteredReports.map((entry) => {
            const isValidated = entry.report.status === 'VALIDE'
            const isExpanded = expandedUserId === entry.user.id
            const customCount = entry.resolvedMissions.filter(
              (m) => m.isCustom,
            ).length

            return (
              <motion.article
                key={entry.user.id}
                layout
                className="ei-card overflow-hidden"
              >
                <div
                  className="h-[4px] w-full"
                  style={{
                    backgroundColor: isValidated ? '#15803d' : '#ff7f00',
                  }}
                />
                <div className="p-5 sm:p-6">
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                    {/* Identité CDC + statut */}
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h2 className="font-heading text-lg font-bold text-[#002798]">
                          {entry.user.prenom} {entry.user.nom}
                        </h2>
                        {isValidated ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 font-heading text-xs font-bold text-emerald-800">
                            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                            Validé
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#fff3e6] px-2.5 py-0.5 font-heading text-xs font-bold text-[#9a4800]">
                            <Clock className="h-3.5 w-3.5 text-[#ff7f00]" />
                            En cours ({entry.resolvedMissions.length}/10)
                          </span>
                        )}
                        {customCount > 0 && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#e8ecfa] px-2.5 py-0.5 font-heading text-[11px] font-bold text-[#002798]">
                            <Sparkles className="h-3 w-3 text-[#ff7f00]" />
                            {customCount} perso
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-xs text-[#5a5f70]">
                        {entry.user.email}
                        {entry.user.groupeLocal
                          ? ` · ${entry.user.groupeLocal}`
                          : ''}
                      </p>
                    </div>

                    {/* Barre d'avancement global */}
                    <div className="w-full lg:w-64">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-heading font-semibold text-[#5a5f70]">
                          Avancement terrain
                        </span>
                        <span className="font-heading font-extrabold text-[#002798] tabular-nums">
                          {entry.overallProgress}%
                        </span>
                      </div>
                      <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-[#eef0f8]">
                        <div
                          className="h-full rounded-full transition-all duration-500"
                          style={{
                            width: `${entry.overallProgress}%`,
                            backgroundColor:
                              entry.overallProgress === 100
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
                        onClick={() =>
                          setExpandedUserId(isExpanded ? null : entry.user.id)
                        }
                        className="ei-btn ei-btn--secondaire px-3.5 py-2 text-xs"
                      >
                        {isExpanded
                          ? 'Masquer les missions'
                          : `Voir les ${entry.resolvedMissions.length} missions`}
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
                        className="ei-btn ei-btn--accent px-3.5 py-2 text-xs"
                        title="Exporter le compte rendu au format JSON"
                      >
                        <Download className="h-3.5 w-3.5" />
                        Export
                      </button>
                    </div>
                  </div>

                  {/* Résumé détaillé dépliable des missions */}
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
                          {entry.resolvedMissions.length === 0 ? (
                            <p className="text-sm text-[#5a5f70]">
                              Aucune mission sélectionnée pour le moment par ce
                              Chef de Camp.
                            </p>
                          ) : (
                            <div className="grid gap-3 md:grid-cols-2">
                              {entry.resolvedMissions.map((mission) => {
                                const mod = MODULE_MAP[mission.moduleId]
                                const pct = entry.report.progress[mission.id] ?? 0
                                return (
                                  <div
                                    key={mission.id}
                                    className="flex flex-col justify-between rounded-xl border border-[#e2e4ec] bg-[#f6f7fb]/75 p-4"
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
                                          <ModuleIcon
                                            name={mod.iconName}
                                            className="h-3 w-3"
                                          />
                                          {mod.label}
                                        </span>

                                        {mission.isCustom && (
                                          <span className="inline-flex items-center gap-1 rounded-full bg-[#fff3e6] px-2 py-0.5 font-heading text-[10px] font-bold text-[#9a4800]">
                                            <Sparkles className="h-2.5 w-2.5 text-[#ff7f00]" />
                                            Personnalisée
                                          </span>
                                        )}
                                      </div>

                                      <h3 className="mt-2 font-heading text-sm font-bold text-[#1c1f2a]">
                                        {mission.title}
                                      </h3>
                                      <p className="mt-1 text-xs text-[#5a5f70]">
                                        {mission.description}
                                      </p>
                                    </div>

                                    {isValidated && (
                                      <div className="mt-3 flex items-center gap-2.5">
                                        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#e2e4ec]">
                                          <div
                                            className="h-full rounded-full"
                                            style={{
                                              width: `${pct}%`,
                                              backgroundColor: mod.primaryHex,
                                            }}
                                          />
                                        </div>
                                        <span className="font-heading text-xs font-bold text-[#1c1f2a] tabular-nums">
                                          {pct}%
                                        </span>
                                      </div>
                                    )}
                                  </div>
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

      {/* Modale d'aperçu & export du compte rendu CDC */}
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
                    Compte rendu CDC · {APP_CONFIG.APP_NAME}
                  </p>
                  <h2
                    id="qg-preview-title"
                    className="mt-0.5 font-heading text-xl font-bold"
                  >
                    {previewEntry.user.prenom} {previewEntry.user.nom}
                  </h2>
                  <p className="mt-0.5 text-xs text-white/80">
                    {previewEntry.user.groupeLocal ?? previewEntry.user.email} ·
                    Statut :{' '}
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
                      Avancement global
                    </p>
                    <p className="font-heading text-xl font-bold text-[#1c1f2a]">
                      {previewEntry.overallProgress}%
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#5a5f70]">
                      Missions personnalisées
                    </p>
                    <p className="font-heading text-xl font-bold text-[#b25400]">
                      {
                        previewEntry.resolvedMissions.filter((m) => m.isCustom)
                          .length
                      }
                    </p>
                  </div>
                </div>

                {previewEntry.resolvedMissions.length === 0 ? (
                  <p className="py-6 text-center text-sm text-[#5a5f70]">
                    Ce Chef de Camp n’a pas encore sélectionné de mission.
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
                              const pct = previewEntry.report.progress[m.id] ?? 0
                              return (
                                <div
                                  key={m.id}
                                  className="rounded-lg border border-[#e2e4ec] p-3.5"
                                >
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
                                    </div>
                                    <span className="font-heading text-xs font-extrabold text-[#002798] tabular-nums">
                                      {pct}%
                                    </span>
                                  </div>
                                  <p className="mt-1 text-xs text-[#5a5f70]">
                                    {m.description}
                                  </p>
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
