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
            className="fixed inset-0 bg-[#253780]/45 backdrop-blur-[3px]"
          />

          {/* Tiroir latéral arrondi */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-full w-full max-w-2xl flex-col overflow-hidden bg-[#f6f8fc] shadow-2xl sm:rounded-l-[32px]"
          >
            {/* En-tête Bleu nuit */}
            <div className="flex items-start justify-between gap-4 bg-[#253780] px-6 py-6 text-white">
              <div className="flex items-start gap-3.5">
                <div className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#ff7f00] text-white">
                  <BookOpen className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-heading text-[11px] font-bold tracking-widest text-[#9ad1a6] uppercase">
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
            <div className="border-b border-[#e1e7f0] bg-white px-6 py-3.5">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedSectionId('all')}
                  className={`rounded-full px-3.5 py-1.5 font-heading text-xs font-semibold transition-all ${
                    effectiveSelectedId === 'all'
                      ? 'bg-[#253780] text-white shadow-xs'
                      : 'bg-[#f6f8fc] text-[#55617a] hover:bg-[#eaf4ec] hover:text-[#253780]'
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
                        ? 'bg-[#2e6f46] text-white shadow-xs'
                        : 'bg-[#f6f8fc] text-[#55617a] hover:bg-[#eaf4ec] hover:text-[#253780]'
                    }`}
                  >
                    {section.category.split(/[,\s&]/)[0]}
                  </button>
                ))}
              </div>
            </div>

            {/* Contenu scrollable */}
            <div className="flex-1 overflow-y-auto px-6 py-6">
              <div className="mb-5 rounded-3xl border border-[#e1e7f0] bg-white p-5 text-sm text-[#55617a]">
                <p className="font-heading text-sm font-bold text-[#253780]">
                  {SUPPORT_GUIDE.subtitle}
                </p>
                <p className="mt-1.5 leading-relaxed">{SUPPORT_GUIDE.intro}</p>
              </div>

              <div className="space-y-4">
                {visibleSections.map((section) => (
                  <article key={section.id} className="ei-card p-5 sm:p-6">
                    <span className="inline-block rounded-full bg-[#eaf4ec] px-3 py-1 font-heading text-[11px] font-bold text-[#2e6f46]">
                      {section.category}
                    </span>
                    <h3 className="mt-2.5 font-heading text-base font-bold text-[#253780]">
                      {section.title}
                    </h3>

                    <ul className="mt-3.5 space-y-2.5">
                      {section.checklist.map((item, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-sm text-[#253780]/90"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2e6f46]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-[#ff7f00]/40 bg-[#fff3e6] p-3.5 text-xs text-[#253780]">
                      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#ff7f00]" />
                      <div>
                        <strong className="font-heading text-[#253780]">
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
            <div className="flex items-center justify-between gap-3 border-t border-[#e1e7f0] bg-white px-6 py-4">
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
