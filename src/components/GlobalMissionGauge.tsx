import { AnimatePresence, motion } from 'framer-motion'
import { Check, CheckCircle2, Send } from 'lucide-react'
import { APP_CONFIG } from '../config'
import { useApp } from '../context/appContextDef'
import { getModulesForBranch } from '../data/missions'
import { ModuleIcon } from './ModuleIcon'

/**
 * Jauge persistante flottante affichée sur toute la phase « Avant le camp ».
 * - Décompte en temps réel de 10 jusqu'à 0 missions restantes.
 * - Pastilles visuelles indiquant quels modules respectent la règle du minimum 1 mission (5 en BC, 6 en BM).
 * - Bouton de validation strictement désactivé tant que les 2 règles ne sont pas remplies.
 */
export function GlobalMissionGauge() {
  const {
    camp,
    validation,
    activeModuleId,
    openModuleSelection,
    submitBeforeCampReport,
  } = useApp()

  const branchModules = getModulesForBranch(camp?.branch)
  const totalRequired = APP_CONFIG.RULES.TOTAL_REQUIRED_MISSIONS
  const progressPercent = Math.min(
    100,
    Math.round((validation.totalSelected / totalRequired) * 100),
  )

  return (
    <div
      id="global-mission-gauge"
      className="sticky top-[82px] z-30 mx-auto max-w-6xl px-4 pt-3 sm:px-6"
    >
      <div className="rounded-[26px] border border-[#14274e]/10 bg-white/92 px-4 py-3.5 backdrop-blur-md ei-floating sm:px-5">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          {/* Compteur principal (10 → 0) + barre de progression */}
          <div className="flex items-center gap-3.5">
            <div
              className={`relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl transition-colors ${
                validation.canSubmit
                  ? 'bg-[#56705b] text-white'
                  : 'bg-[#14274e] text-white'
              }`}
            >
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
                <p className="font-heading text-sm font-bold text-[#14274e]">
                  {validation.remaining === 0 ? (
                    <span className="text-[#56705b]">
                      0 mission restante — quota de {totalRequired} atteint
                    </span>
                  ) : (
                    <>
                      Encore{' '}
                      <span className="text-[#56705b]">
                        {validation.remaining} mission
                        {validation.remaining > 1 ? 's' : ''}
                      </span>{' '}
                      à sélectionner
                    </>
                  )}
                </p>
                <span className="rounded-full bg-[#edf3ec] px-2.5 py-0.5 font-heading text-[11px] font-bold text-[#56705b] tabular-nums">
                  {validation.totalSelected} / {totalRequired}
                </span>
              </div>

              {/* Barre de progression douce */}
              <div className="mt-1.5 h-2.5 w-full max-w-[260px] overflow-hidden rounded-full bg-[#f5f6f9] ring-1 ring-[#e3e7ee]">
                <motion.div
                  className="h-full rounded-full"
                  animate={{
                    width: `${progressPercent}%`,
                    backgroundColor: validation.canSubmit
                      ? '#56705b'
                      : validation.isExactTotal
                        ? '#e8a33d'
                        : '#14274e',
                  }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
            </div>
          </div>

          {/* Pastilles modules (5 en BC, 6 en BM) */}
          <div className="flex flex-wrap items-center gap-1.5">
            {branchModules.map((mod) => {
              const count = validation.countsByModule[mod.id]
              const satisfied = count >= APP_CONFIG.RULES.MIN_MISSIONS_PER_MODULE
              const isCurrent = activeModuleId === mod.id
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => openModuleSelection(mod.id)}
                  title={`${mod.label} : ${count} mission${count > 1 ? 's' : ''} sélectionnée${count > 1 ? 's' : ''} (minimum 1 requise)`}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-heading text-[11px] font-semibold transition-all ${
                    isCurrent
                      ? 'border-[#14274e] bg-[#14274e] text-white shadow-xs'
                      : satisfied
                        ? 'border-[#a9c0a6] bg-[#edf3ec] text-[#14274e] hover:border-[#56705b]'
                        : 'border-[#e3e7ee] bg-[#f5f6f9] text-[#566376] hover:border-[#a9c0a6] hover:text-[#14274e]'
                  }`}
                >
                  <span
                    className={`flex h-4 w-4 items-center justify-center rounded-full ${
                      isCurrent
                        ? 'bg-[#e8a33d] text-[#14274e]'
                        : satisfied
                          ? 'bg-[#56705b] text-white'
                          : 'bg-[#e3e7ee] text-[#566376]'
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
                        ? 'text-[#a9c0a6]'
                        : satisfied
                          ? 'font-bold text-[#56705b]'
                          : 'text-[#566376]'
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
              className={`ei-btn w-full px-5 py-2.5 text-xs sm:w-auto ${
                validation.canSubmit ? 'ei-btn--accent' : 'ei-btn--primaire'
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
