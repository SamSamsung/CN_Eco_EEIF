import { AnimatePresence, motion } from 'framer-motion'
import {
  AlertTriangle,
  Award,
  BookOpen,
  CheckCircle2,
  CloudCheck,
  RotateCcw,
  Sparkles,
  X,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import { APP_CONFIG } from '../config'
import { useApp } from '../context/appContextDef'
import { MODULES } from '../data/missions'
import { calculateOverallProgress, resolveReportMissions } from '../services/db'
import type { Mission } from '../types'
import { ModuleIcon } from './ModuleIcon'

const QUICK_STEPS = [0, 25, 50, 75, 100]

export function AfterCampPage() {
  const {
    user,
    report,
    updateProgress,
    resetToBeforeCamp,
    setSupportGuideOpen,
  } = useApp()
  const [lastSavedAt, setLastSavedAt] = useState<string | null>(null)
  const [showResetModal, setShowResetModal] = useState(false)

  const resolvedMissions = useMemo(
    () => (report ? resolveReportMissions(report) : []),
    [report],
  )

  const overallProgress = useMemo(
    () => (report ? calculateOverallProgress(report) : 0),
    [report],
  )

  const completedCount = useMemo(() => {
    if (!report) return 0
    return resolvedMissions.filter((m) => (report.progress[m.id] ?? 0) === 100)
      .length
  }, [report, resolvedMissions])

  const groupedByModule = useMemo(() => {
    return MODULES.map((mod) => ({
      module: mod,
      missions: resolvedMissions.filter((m) => m.moduleId === mod.id),
    })).filter((group) => group.missions.length > 0)
  }, [resolvedMissions])

  if (!report) return null

  const handleProgressChange = (missionId: string, nextValue: number) => {
    updateProgress(missionId, nextValue)
    setLastSavedAt(
      new Date().toLocaleTimeString('fr-FR', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      }),
    )
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      {/* En-tête Phase Après le camp */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="ei-card mb-8 overflow-hidden"
      >
        <div className="h-[5px] w-full bg-[#002798]" />
        <div className="p-6 sm:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 font-heading text-xs font-bold text-emerald-800">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                  Compte rendu transmis au QG EEIF
                </span>
                {lastSavedAt && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#eef0f8] px-2.5 py-1 text-[11px] font-semibold text-[#5a5f70]">
                    <CloudCheck className="h-3.5 w-3.5 text-[#002798]" />
                    Sauvegardé à {lastSavedAt}
                  </span>
                )}
              </div>

              <h1 className="mt-3 font-heading text-2xl font-bold text-[#002798] sm:text-3xl">
                Suivi d’avancement · Après le camp
              </h1>
              <p className="mt-1.5 max-w-2xl text-sm text-[#5a5f70]">
                {user?.prenom} {user?.nom}
                {user?.groupeLocal ? ` — ${user.groupeLocal}` : ''} · Ajustez en
                temps réel la progression de vos{' '}
                <strong className="text-[#1c1f2a]">
                  {resolvedMissions.length} missions
                </strong>{' '}
                pendant et après le camp. Chaque modification est enregistrée
                instantanément et visible par le QG.
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  id="btn-reset-before-camp"
                  onClick={() => setShowResetModal(true)}
                  className="ei-btn ei-btn--secondaire px-3.5 py-2 text-xs"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Réinitialiser et revenir à « Avant le camp »
                </button>
              </div>
            </div>

            {/* Jauge de progression globale */}
            <div className="w-full rounded-2xl border border-[#e2e4ec] bg-[#f6f7fb] p-5 lg:w-[330px]">
              <div className="flex items-baseline justify-between">
                <span className="font-heading text-xs font-bold tracking-wide text-[#5a5f70] uppercase">
                  Progression globale
                </span>
                <motion.span
                  key={overallProgress}
                  initial={{ scale: 0.9 }}
                  animate={{ scale: 1 }}
                  id="after-camp-overall-progress"
                  className="font-heading text-3xl font-extrabold text-[#002798] tabular-nums"
                >
                  {overallProgress}%
                </motion.span>
              </div>

              <div className="mt-3 h-3 w-full overflow-hidden rounded-full bg-[#e2e4ec]">
                <motion.div
                  className="h-full rounded-full"
                  animate={{
                    width: `${overallProgress}%`,
                    backgroundColor:
                      overallProgress === 100
                        ? '#15803d'
                        : overallProgress >= 50
                          ? '#002798'
                          : '#ff7f00',
                  }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>

              <div className="mt-3 flex items-center justify-between text-xs text-[#5a5f70]">
                <span className="inline-flex items-center gap-1 font-semibold text-[#1c1f2a]">
                  <Award className="h-3.5 w-3.5 text-[#ff7f00]" />
                  {completedCount}/{resolvedMissions.length} à 100 %
                </span>
                <button
                  type="button"
                  onClick={() => setSupportGuideOpen(true)}
                  className="inline-flex items-center gap-1 font-heading font-semibold text-[#002798] hover:underline"
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  Fiche-guide
                </button>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Liste des 10 missions regroupées par module */}
      <div className="space-y-8">
        {groupedByModule.map(({ module: mod, missions }) => {
          const moduleAvg = Math.round(
            missions.reduce(
              (sum, m) => sum + (report.progress[m.id] ?? 0),
              0,
            ) / missions.length,
          )

          return (
            <section
              key={mod.id}
              aria-labelledby={`after-module-${mod.id}`}
              className="ei-card overflow-hidden"
            >
              <div
                className="h-[4px] w-full"
                style={{ backgroundColor: mod.primaryHex }}
              />
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e2e4ec] bg-[#f6f7fb]/65 px-5 py-4 sm:px-6">
                <div className="flex items-center gap-3">
                  <div
                    className="flex h-10 w-10 items-center justify-center rounded-xl"
                    style={{
                      backgroundColor: mod.softBgHex,
                      color: mod.primaryHex,
                    }}
                  >
                    <ModuleIcon name={mod.iconName} className="h-5 w-5" />
                  </div>
                  <div>
                    <h2
                      id={`after-module-${mod.id}`}
                      className="font-heading text-base font-bold text-[#1c1f2a] sm:text-lg"
                    >
                      {mod.label}
                    </h2>
                    <p className="text-xs text-[#5a5f70]">
                      {missions.length} mission{missions.length > 1 ? 's' : ''}{' '}
                      retenue{missions.length > 1 ? 's' : ''}
                    </p>
                  </div>
                </div>

                <span
                  className="rounded-full px-3 py-1 font-heading text-xs font-bold tabular-nums"
                  style={{
                    backgroundColor: mod.softBgHex,
                    color: mod.textHex,
                  }}
                >
                  Moyenne module : {moduleAvg}%
                </span>
              </div>

              <div className="divide-y divide-[#e2e4ec]">
                {missions.map((mission: Mission) => {
                  const value = report.progress[mission.id] ?? 0
                  return (
                    <div
                      key={mission.id}
                      className="p-5 transition-colors hover:bg-[#f6f7fb]/40 sm:p-6"
                    >
                      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                        <div className="max-w-2xl">
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="font-heading text-base font-bold text-[#1c1f2a]">
                              {mission.title}
                            </h3>
                            {mission.isCustom && (
                              <span className="inline-flex items-center gap-1 rounded-full bg-[#fff3e6] px-2.5 py-0.5 font-heading text-[10px] font-bold text-[#9a4800]">
                                <Sparkles className="h-3 w-3 text-[#ff7f00]" />
                                Mission personnalisée
                              </span>
                            )}
                            {value === 100 && (
                              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 font-heading text-[10px] font-bold text-emerald-800">
                                <CheckCircle2 className="h-3 w-3 text-emerald-600" />
                                Réalisée
                              </span>
                            )}
                          </div>
                          <p className="mt-1 text-sm text-[#5a5f70]">
                            {mission.description}
                          </p>
                        </div>

                        {/* Contrôle de jauge individuel (curseur + paliers rapides mobile) */}
                        <div className="w-full shrink-0 rounded-xl border border-[#e2e4ec] bg-[#f6f7fb] p-3.5 lg:w-[320px]">
                          <div className="mb-2 flex items-center justify-between">
                            <label
                              htmlFor={`slider-${mission.id}`}
                              className="font-heading text-xs font-semibold text-[#5a5f70]"
                            >
                              Avancement terrain
                            </label>
                            <span
                              id={`progress-value-${mission.id}`}
                              className="font-heading text-base font-extrabold tabular-nums"
                              style={{ color: mod.primaryHex }}
                            >
                              {value}%
                            </span>
                          </div>

                          <input
                            id={`slider-${mission.id}`}
                            type="range"
                            min={0}
                            max={100}
                            step={5}
                            value={value}
                            onChange={(e) =>
                              handleProgressChange(
                                mission.id,
                                Number(e.target.value),
                              )
                            }
                            className="ei-slider w-full"
                            style={
                              {
                                '--slider-accent': mod.primaryHex,
                                background: `linear-gradient(to right, ${mod.primaryHex} 0%, ${mod.primaryHex} ${value}%, #dde1ec ${value}%, #dde1ec 100%)`,
                              } as React.CSSProperties
                            }
                            aria-label={`Avancement pour ${mission.title}`}
                          />

                          <div className="mt-2.5 flex items-center justify-between gap-1">
                            {QUICK_STEPS.map((step) => (
                              <button
                                key={step}
                                type="button"
                                onClick={() =>
                                  handleProgressChange(mission.id, step)
                                }
                                className={`flex-1 rounded-md py-1 font-heading text-[11px] font-bold transition-colors ${
                                  value === step
                                    ? 'text-white'
                                    : 'bg-white text-[#5a5f70] ring-1 ring-[#e2e4ec] hover:text-[#1c1f2a]'
                                }`}
                                style={
                                  value === step
                                    ? { backgroundColor: mod.primaryHex }
                                    : undefined
                                }
                              >
                                {step}%
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </section>
          )
        })}
      </div>

      {/* Note de bas de page */}
      <p className="mt-8 text-center text-xs text-[#5a5f70]">
        {APP_CONFIG.APP_NAME} · Toutes vos mises à jour d’avancement sont
        automatiquement synchronisées avec le tableau de bord du QG{' '}
        {APP_CONFIG.ORGANIZATION_SHORT}.
      </p>

      {/* Modale de confirmation de réinitialisation */}
      <AnimatePresence>
        {showResetModal && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="reset-modal-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowResetModal(false)}
              className="fixed inset-0 bg-[#1c1f2a]/50 backdrop-blur-[2px]"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.22 }}
              className="relative z-10 w-full max-w-md overflow-hidden rounded-[14px] bg-white shadow-2xl"
            >
              <div className="h-[5px] w-full bg-[#ff7f00]" />
              <div className="p-6">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#fff3e6] text-[#b25400]">
                    <AlertTriangle className="h-5 w-5" />
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowResetModal(false)}
                    className="rounded-lg p-1.5 text-[#5a5f70] hover:bg-[#f6f7fb] hover:text-[#1c1f2a]"
                    aria-label="Fermer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <h2
                  id="reset-modal-title"
                  className="mt-4 font-heading text-lg font-bold text-[#002798]"
                >
                  Réinitialiser et revenir à « Avant le camp » ?
                </h2>
                <p className="mt-2 text-sm text-[#5a5f70]">
                  Cette action remettra votre compte rendu en statut{' '}
                  <strong className="text-[#1c1f2a]">En cours</strong>,
                  effacera votre sélection actuelle de 10 missions ainsi que les
                  jauges d’avancement, et vous renverra au choix des 6 modules.
                </p>

                <div className="mt-6 flex flex-wrap items-center justify-end gap-2.5">
                  <button
                    type="button"
                    id="btn-cancel-reset-before-camp"
                    onClick={() => setShowResetModal(false)}
                    className="ei-btn ei-btn--secondaire px-4 py-2 text-xs"
                  >
                    Annuler
                  </button>
                  <button
                    type="button"
                    id="btn-confirm-reset-before-camp"
                    onClick={() => {
                      setShowResetModal(false)
                      resetToBeforeCamp()
                    }}
                    className="ei-btn ei-btn--accent px-4 py-2 text-xs"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Confirmer la réinitialisation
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
