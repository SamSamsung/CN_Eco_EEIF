import { AnimatePresence, motion } from 'framer-motion'
import { AlertTriangle, BookOpen, CheckCircle2, Printer, X } from 'lucide-react'
import { useState } from 'react'
import { APP_CONFIG } from '../config'
import { useApp } from '../context/appContextDef'
import { SUPPORT_GUIDE } from '../data/supportGuide'

export function SupportGuideDrawer() {
  const { supportGuideOpen, setSupportGuideOpen } = useApp()
  const [selectedSectionId, setSelectedSectionId] = useState<string>('all')

  const visibleSections =
    selectedSectionId === 'all'
      ? SUPPORT_GUIDE.sections
      : SUPPORT_GUIDE.sections.filter((s) => s.id === selectedSectionId)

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
            className="fixed inset-0 bg-[#1c1f2a]/45 backdrop-blur-[2px]"
          />

          {/* Tiroir latéral */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-full w-full max-w-2xl flex-col bg-[#f6f8f4] shadow-2xl"
          >
            {/* En-tête bleu EEIF */}
            <div className="flex items-start justify-between gap-4 bg-[#4a5d23] px-6 py-5 text-white">
              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#14274e] text-white ring-1 ring-white/20">
                  <BookOpen className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-heading text-[11px] font-bold tracking-widest text-[#dce8ff] uppercase">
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
                className="rounded-lg p-2 text-white/80 transition-colors hover:bg-white/12 hover:text-white"
                aria-label="Fermer la fiche-guide"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Filtres rapides par thématique */}
            <div className="border-b border-[#dfe4da] bg-white px-6 py-3">
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setSelectedSectionId('all')}
                  className={`rounded-full px-3 py-1 font-heading text-xs font-semibold transition-colors ${
                    selectedSectionId === 'all'
                      ? 'bg-[#4a5d23] text-white'
                      : 'bg-[#ecefe8] text-[#1c1f2a] hover:bg-[#eef2e6]'
                  }`}
                >
                  Tout voir (6)
                </button>
                {SUPPORT_GUIDE.sections.map((section) => (
                  <button
                    key={section.id}
                    type="button"
                    onClick={() => setSelectedSectionId(section.id)}
                    className={`rounded-full px-3 py-1 font-heading text-xs font-semibold transition-colors ${
                      selectedSectionId === section.id
                        ? 'bg-[#4a5d23] text-white'
                        : 'bg-[#ecefe8] text-[#1c1f2a] hover:bg-[#eef2e6]'
                    }`}
                  >
                    {section.category.split(/[,\s&]/)[0]}
                  </button>
                ))}
              </div>
            </div>

            {/* Contenu scrollable */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              <div className="mb-5 rounded-xl border border-[#dfe4da] bg-white p-4 text-sm text-[#555c53]">
                <p className="font-heading text-sm font-semibold text-[#4a5d23]">
                  {SUPPORT_GUIDE.subtitle}
                </p>
                <p className="mt-1.5">{SUPPORT_GUIDE.intro}</p>
              </div>

              <div className="space-y-4">
                {visibleSections.map((section) => (
                  <article
                    key={section.id}
                    className="ei-card overflow-hidden"
                  >
                    <div className="h-[4px] w-full bg-[#4a5d23]" />
                    <div className="p-5">
                      <span className="inline-block rounded-full bg-[#eef2e6] px-2.5 py-0.5 font-heading text-[11px] font-bold text-[#4a5d23]">
                        {section.category}
                      </span>
                      <h3 className="mt-2 font-heading text-base font-bold text-[#1c1f2a]">
                        {section.title}
                      </h3>

                      <ul className="mt-3 space-y-2.5">
                        {section.checklist.map((item, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2.5 text-sm text-[#1c1f2a]"
                          >
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#4a5d23]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-4 flex items-start gap-2.5 rounded-lg border-l-4 border-[#14274e] bg-[#eaf0f9] p-3 text-xs text-[#14274e]">
                        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#14274e]" />
                        <div>
                          <strong className="font-heading text-[#1c1f2a]">
                            Point de vigilance bon de commande :{' '}
                          </strong>
                          {section.vigilancePoint}
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            {/* Pied de tiroir */}
            <div className="flex items-center justify-between gap-3 border-t border-[#dfe4da] bg-white px-6 py-4">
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
                className="ei-btn ei-btn--primaire px-5 py-2 text-xs"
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
