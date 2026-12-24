import { AnimatePresence, motion } from 'framer-motion'
import { Image as ImageIcon, Maximize2, X } from 'lucide-react'
import type { Mission } from '../types'

interface ReferencePhotoTriggerProps {
  mission: Mission
  onOpen: (mission: Mission) => void
}

/**
 * Vignette discrète et tactile affichée sur les missions qui disposent d'une photo
 * d'exemple concrète (sans perturber l'harmonie des croquis aux feutres verts).
 */
export function ReferencePhotoTrigger({
  mission,
  onOpen,
}: ReferencePhotoTriggerProps) {
  if (!mission.referenceImage) return null

  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation()
        onOpen(mission)
      }}
      className="group/ref mt-3.5 flex w-full items-center gap-3 rounded-2xl border border-[#e1e7f0] bg-[#f6f8fc] p-2 pr-3.5 text-left transition-all hover:border-[#253780]/35 hover:bg-white hover:shadow-xs"
      aria-label={`Voir la photo d'exemple pour ${mission.title}`}
    >
      <img
        src={mission.referenceImage}
        alt={mission.referenceCaption ?? mission.title}
        className="h-12 w-16 shrink-0 rounded-xl object-cover ring-1 ring-[#253780]/10"
        loading="lazy"
      />
      <div className="min-w-0 flex-1">
        <span className="inline-flex items-center gap-1 font-heading text-[11px] font-bold text-[#253780]">
          <ImageIcon className="h-3.5 w-3.5 text-[#ff7f00]" />
          Voir l’exemple photo
        </span>
        {mission.referenceCaption && (
          <p className="mt-0.5 line-clamp-1 text-[11px] text-[#55617a]">
            {mission.referenceCaption}
          </p>
        )}
      </div>
      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-[#253780] ring-1 ring-[#e1e7f0] transition-colors group-hover/ref:bg-[#253780] group-hover/ref:text-white">
        <Maximize2 className="h-3.5 w-3.5" />
      </span>
    </button>
  )
}

interface ReferencePhotoModalProps {
  mission: Mission | null
  onClose: () => void
}

export function ReferencePhotoModal({
  mission,
  onClose,
}: ReferencePhotoModalProps) {
  return (
    <AnimatePresence>
      {mission?.referenceImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="ref-photo-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#253780]/60 backdrop-blur-[3px]"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.22 }}
            className="relative z-10 flex max-h-[88vh] w-full max-w-xl flex-col overflow-hidden rounded-[28px] bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between gap-3 bg-[#253780] px-6 py-4 text-white">
              <div className="min-w-0">
                <p className="font-heading text-[10px] font-bold tracking-widest text-[#ff7f00] uppercase">
                  Exemple terrain · Nevet
                </p>
                <h2
                  id="ref-photo-modal-title"
                  className="truncate font-heading text-sm font-bold text-white sm:text-base"
                >
                  {mission.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="rounded-full bg-white/12 p-2 text-white/90 transition-colors hover:bg-white/22 hover:text-white"
                aria-label="Fermer l'exemple photo"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex items-center justify-center bg-[#f6f8fc] p-5">
              <img
                src={mission.referenceImage}
                alt={mission.referenceCaption ?? mission.title}
                className="max-h-[56vh] w-auto rounded-2xl border border-[#e1e7f0] bg-white object-contain shadow-sm"
              />
            </div>

            {mission.referenceCaption && (
              <div className="border-t border-[#e1e7f0] bg-white px-6 py-4 text-sm text-[#55617a]">
                <p className="font-medium text-[#253780]">
                  {mission.referenceCaption}
                </p>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
