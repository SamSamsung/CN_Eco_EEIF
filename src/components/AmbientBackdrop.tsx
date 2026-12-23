import { AnimatePresence, motion } from 'framer-motion'
import { MODULE_MAP } from '../data/missions'
import type { ModuleId } from '../types'

interface AmbientBackdropProps {
  activeModuleId: ModuleId | null
}

/**
 * Arrière-plan immersif à transition lente (Framer Motion).
 * Passe progressivement du fond neutre blanc-sauge (#f6f8f4) à une ambiance
 * chromatique dédiée à chacun des 6 modules lors de leur ouverture ou changement d'onglet.
 */
export function AmbientBackdrop({ activeModuleId }: AmbientBackdropProps) {
  const theme = activeModuleId ? MODULE_MAP[activeModuleId] : null

  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#f6f8f4]"
      aria-hidden="true"
    >
      <AnimatePresence mode="sync">
        {theme ? (
          <motion.div
            key={theme.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
            style={{ background: theme.ambientBg }}
          >
            {/* Halos organiques très doux pour une immersion progressive */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
              className="absolute -top-32 -right-24 h-[520px] w-[520px] rounded-full blur-3xl"
              style={{ backgroundColor: theme.ambientAccentOrb1 }}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.04 }}
              transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
              className="absolute -bottom-40 -left-24 h-[540px] w-[540px] rounded-full blur-3xl"
              style={{ backgroundColor: theme.ambientAccentOrb2 }}
            />
          </motion.div>
        ) : (
          <motion.div
            key="default-eeif"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 bg-[#f6f8f4]"
          >
            <div
              className="absolute -top-28 right-0 h-[420px] w-[420px] rounded-full blur-3xl"
              style={{ backgroundColor: 'rgba(74, 93, 35, 0.06)' }}
            />
            <div
              className="absolute bottom-0 left-0 h-[360px] w-[360px] rounded-full blur-3xl"
              style={{ backgroundColor: 'rgba(20, 39, 78, 0.06)' }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
