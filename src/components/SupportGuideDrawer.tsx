import { AnimatePresence, motion } from 'framer-motion'
import { AlertTriangle, BookOpen, CheckCircle2, Printer, X } from 'lucide-react'
import { useState } from 'react'
import { APP_CONFIG } from '../config'
import { useApp } from '../context/appContextDef'
import { SUPPORT_GUIDE } from '../data/supportGuide'

export function SupportGuideDrawer() {
  const { camp, supportGuideOpen, setSupportGuideOpen } = useApp()
  const [selectedSectionId, setSelectedSectionId] = useState<string>('all')

  const availableSections =
    camp?.branch === 'BC'
      ? SUPPORT_GUIDE.sections.filter((s) => s.id !== 'feu_gaz')
      : SUPPORT_GUIDE.sections

  const effectiveSelectedId =
    selectedSectionId !== 'all' &&
    !availableSections.some((s) => s.id === selectedSectionId)
      ? 'all'
      : selectedSectionId

  const visibleSections =
    effectiveSelectedId === 'all'
      ? availableSections
      : availableSections.filter((s) => s.id === effectiveSelectedId)

  return (
    <AnimatePresence>
      {supportGuideOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="support-guide-title"
        >
          {/* Voile d'arrière-plan */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setSupportGuideOpen(false)}
            className="fixed inset-0 bg-[#14274e]/45 backdrop-blur-[3px]"
          />

          {/* Tiroir latéral arrondi */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-full w-full max-w-2xl flex-col overflow-hidden bg-[#f5f6f9] shadow-2xl sm:rounded-l-[32px]"
          >
            {/* En-tête Bleu nuit */}
            <div className="flex items-start justify-between gap-4 bg-[#14274e] px-6 py-6 text-white">
              <div className="flex items-start gap-3.5">
                <div className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#e8a33d] text-[#14274e]">
                  <BookOpen className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-heading text-[11px] font-bold tracking-widest text-[#a9c0a6] uppercase">
                    Document de support · {APP_CONFIG.APP_NAME}
                  </p>
                  <h2
                    id="support-guide-title"
                    className="mt-0.5 font-heading text-lg font-bold leading-snug text-white sm:text-xl"
                  >
                    {SUPPORT_GUIDE.title}
                  </h2>
                </div>
              </div>
              <button
                type="button"
                id="btn-close-support-guide"
                onClick={() => setSupportGuideOpen(false)}
                className="rounded-full bg-white/10 p-2 text-white/85 transition-colors hover:bg-white/20 hover:text-white"
                aria-label="Fermer la fiche-guide"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Filtres rapides en pilules */}
            <div className="border-b border-[#e3e7ee] bg-white px-6 py-3.5">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedSectionId('all')}
                  className={`rounded-full px-3.5 py-1.5 font-heading text-xs font-semibold transition-all ${
                    effectiveSelectedId === 'all'
                      ? 'bg-[#14274e] text-white shadow-xs'
                      : 'bg-[#f5f6f9] text-[#566376] hover:bg-[#edf3ec] hover:text-[#14274e]'
                  }`}
                >
                  Tout voir ({availableSections.length})
                </button>
                {availableSections.map((section) => (
                  <button
                    key={section.id}
                    type="button"
                    onClick={() => setSelectedSectionId(section.id)}
                    className={`rounded-full px-3.5 py-1.5 font-heading text-xs font-semibold transition-all ${
                      effectiveSelectedId === section.id
                        ? 'bg-[#56705b] text-white shadow-xs'
                        : 'bg-[#f5f6f9] text-[#566376] hover:bg-[#edf3ec] hover:text-[#14274e]'
                    }`}
                  >
                    {section.category.split(/[,\s&]/)[0]}
                  </button>
                ))}
              </div>
            </div>

            {/* Contenu scrollable */}
            <div className="flex-1 overflow-y-auto px-6 py-6">
              <div className="mb-5 rounded-3xl border border-[#e3e7ee] bg-white p-5 text-sm text-[#566376]">
                <p className="font-heading text-sm font-bold text-[#14274e]">
                  {SUPPORT_GUIDE.subtitle}
                </p>
                <p className="mt-1.5 leading-relaxed">{SUPPORT_GUIDE.intro}</p>
              </div>

              <div className="space-y-4">
                {visibleSections.map((section) => (
                  <article key={section.id} className="ei-card p-5 sm:p-6">
                    <span className="inline-block rounded-full bg-[#edf3ec] px-3 py-1 font-heading text-[11px] font-bold text-[#56705b]">
                      {section.category}
                    </span>
                    <h3 className="mt-2.5 font-heading text-base font-bold text-[#14274e]">
                      {section.title}
                    </h3>

                    <ul className="mt-3.5 space-y-2.5">
                      {section.checklist.map((item, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-sm text-[#14274e]/90"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#56705b]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-[#e8a33d]/40 bg-[#fdf4e4] p-3.5 text-xs text-[#14274e]">
                      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#e8a33d]" />
                      <div>
                        <strong className="font-heading text-[#14274e]">
                          Point de vigilance bon de commande :{' '}
                        </strong>
                        {section.vigilancePoint}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            {/* Pied de tiroir */}
            <div className="flex items-center justify-between gap-3 border-t border-[#e3e7ee] bg-white px-6 py-4">
              <button
                type="button"
                onClick={() => window.print()}
                className="ei-btn ei-btn--secondaire px-4 py-2 text-xs"
              >
                <Printer className="h-4 w-4" />
                Imprimer la fiche
              </button>
              <button
                type="button"
                onClick={() => setSupportGuideOpen(false)}
                className="ei-btn ei-btn--primaire px-5 py-2.5 text-xs"
              >
                Fermer et revenir aux missions
              </button>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  )
}
