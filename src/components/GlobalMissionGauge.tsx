import { AnimatePresence, motion } from 'framer-motion'
import { Check, CheckCircle2, Send } from 'lucide-react'
import { APP_CONFIG } from '../config'
import { useApp } from '../context/appContextDef'
import { MODULES } from '../data/missions'
import { ModuleIcon } from './ModuleIcon'

/**
 * Jauge persistante globale affichée sur toute la phase « Avant le camp ».
 * - Décompte en temps réel de 10 jusqu'à 0 missions restantes.
 * - 6 pastilles visuelles indiquant quels modules respectent la règle du minimum 1 mission.
 * - Bouton de validation strictement désactivé tant que les 2 règles ne sont pas remplies.
 */
export function GlobalMissionGauge() {
  const {
    validation,
    activeModuleId,
    openModuleSelection,
    submitBeforeCampReport,
  } = useApp()

  const totalRequired = APP_CONFIG.RULES.TOTAL_REQUIRED_MISSIONS
  const progressPercent = Math.min(
    100,
    Math.round((validation.totalSelected / totalRequired) * 100),
  )

  return (
    <div
      id="global-mission-gauge"
      className="sticky top-[72px] z-30 border-b border-[#dfe4da] bg-white/95 backdrop-blur-md ei-floating"
    >
      <div className="mx-auto max-w-6xl px-4 py-3 sm:px-6">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          {/* Compteur principal (10 → 0) + barre de progression */}
          <div className="flex items-center gap-3.5">
            <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#4a5d23] text-white">
              <AnimatePresence mode="popLayout">
                <motion.span
                  key={validation.remaining}
                  initial={{ y: -8, opacity: 0, scale: 0.85 }}
                  animate={{ y: 0, opacity: 1, scale: 1 }}
                  exit={{ y: 8, opacity: 0, scale: 0.85 }}
                  transition={{ duration: 0.2 }}
                  id="gauge-remaining-count"
                  className="font-heading text-xl font-extrabold tabular-nums"
                >
                  {validation.remaining}
                </motion.span>
              </AnimatePresence>
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                <p className="font-heading text-sm font-bold text-[#1c1f2a]">
                  {validation.remaining === 0 ? (
                    <span className="text-[#4a5d23]">
                      0 mission restante — quota de {totalRequired} atteint
                    </span>
                  ) : (
                    <>
                      Encore{' '}
                      <span className="text-[#4a5d23]">
                        {validation.remaining} mission
                        {validation.remaining > 1 ? 's' : ''}
                      </span>{' '}
                      à sélectionner
                    </>
                  )}
                </p>
                <span className="rounded-full bg-[#eef2e6] px-2 py-0.5 font-heading text-[11px] font-bold text-[#4a5d23] tabular-nums">
                  {validation.totalSelected} / {totalRequired}
                </span>
              </div>

              {/* Barre de progression animée */}
              <div className="mt-1.5 h-2 w-full max-w-[260px] overflow-hidden rounded-full bg-[#ecefe8]">
                <motion.div
                  className="h-full rounded-full"
                  animate={{
                    width: `${progressPercent}%`,
                    backgroundColor: validation.canSubmit
                      ? '#15803d'
                      : validation.isExactTotal
                        ? '#14274e'
                        : '#4a5d23',
                  }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
            </div>
          </div>

          {/* 6 pastilles modules (règle min 1 par module) */}
          <div className="flex flex-wrap items-center gap-1.5">
            {MODULES.map((mod) => {
              const count = validation.countsByModule[mod.id]
              const satisfied = count >= APP_CONFIG.RULES.MIN_MISSIONS_PER_MODULE
              const isCurrent = activeModuleId === mod.id
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => openModuleSelection(mod.id)}
                  title={`${mod.label} : ${count} mission${count > 1 ? 's' : ''} sélectionnée${count > 1 ? 's' : ''} (minimum 1 requise)`}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-heading text-[11px] font-semibold transition-all ${
                    isCurrent
                      ? 'border-[#4a5d23] bg-[#4a5d23] text-white'
                      : satisfied
                        ? 'border-emerald-300 bg-emerald-50 text-emerald-900 hover:border-emerald-500'
                        : 'border-[#dfe4da] bg-[#f6f8f4] text-[#555c53] hover:border-[#4a5d23]/50 hover:text-[#1c1f2a]'
                  }`}
                >
                  <span
                    className={`flex h-4 w-4 items-center justify-center rounded-full ${
                      isCurrent
                        ? 'bg-white/20 text-white'
                        : satisfied
                          ? 'bg-emerald-600 text-white'
                          : 'bg-[#dfe4da] text-[#555c53]'
                    }`}
                  >
                    {satisfied ? (
                      <Check className="h-2.5 w-2.5" strokeWidth={3} />
                    ) : (
                      <ModuleIcon name={mod.iconName} className="h-2.5 w-2.5" />
                    )}
                  </span>
                  <span>{mod.shortLabel}</span>
                  <span
                    className={`tabular-nums ${
                      isCurrent
                        ? 'text-white/90'
                        : satisfied
                          ? 'text-emerald-700'
                          : 'text-[#555c53]'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              )
            })}
          </div>

          {/* Bouton Valider et transmettre */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              id="btn-validate-report-top"
              disabled={!validation.canSubmit}
              onClick={submitBeforeCampReport}
              className={`ei-btn w-full px-4 py-2.5 text-xs sm:w-auto ${
                validation.canSubmit
                  ? 'ei-btn--accent shadow-xs'
                  : 'ei-btn--primaire'
              }`}
              title={
                validation.canSubmit
                  ? 'Toutes les conditions sont remplies — cliquez pour valider'
                  : 'Sélectionnez exactement 10 missions et au moins 1 par module'
              }
            >
              {validation.canSubmit ? (
                <CheckCircle2 className="h-4 w-4" />
              ) : (
                <Send className="h-3.5 w-3.5" />
              )}
              <span>Valider et transmettre</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
