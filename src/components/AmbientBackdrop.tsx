import { AnimatePresence, motion } from 'framer-motion'
import { MODULE_MAP } from '../data/missions'
import type { ModuleId } from '../types'

interface AmbientBackdropProps {
  activeModuleId: ModuleId | null
}

/**
 * Arrière-plan immersif à transition lente (Framer Motion).
 * Passe progressivement du fond clair eeif.org (#F6F8FC) aux ambiances douces
 * de chaque module avec des halos organiques arrondis.
 */
export function AmbientBackdrop({ activeModuleId }: AmbientBackdropProps) {
  const theme = activeModuleId ? MODULE_MAP[activeModuleId] : null

  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#F6F8FC]"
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
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
              className="absolute -top-32 -right-24 h-[540px] w-[540px] rounded-full blur-3xl"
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
            key="default-eeif-nevet"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 bg-[#F6F8FC]"
          >
            <div
              className="absolute -top-24 right-0 h-[440px] w-[440px] rounded-full blur-3xl"
              style={{ backgroundColor: 'rgba(37, 55, 128, 0.08)' }}
            />
            <div
              className="absolute bottom-0 left-0 h-[380px] w-[380px] rounded-full blur-3xl"
              style={{ backgroundColor: 'rgba(46, 111, 70, 0.10)' }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
