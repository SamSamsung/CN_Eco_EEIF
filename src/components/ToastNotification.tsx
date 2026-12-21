import { AnimatePresence, motion } from 'framer-motion'
import { AlertCircle, CheckCircle2, Info } from 'lucide-react'
import { useApp } from '../context/appContextDef'

export function ToastNotification() {
  const { toastMessage } = useApp()

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed right-4 bottom-5 left-4 z-50 flex justify-center sm:left-auto sm:justify-end"
    >
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            key={toastMessage.id}
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.24 }}
            className={`pointer-events-auto flex max-w-md items-start gap-2.5 rounded-xl border px-4 py-3 text-sm shadow-lg ${
              toastMessage.tone === 'success'
                ? 'border-emerald-200 bg-emerald-950 text-white'
                : toastMessage.tone === 'warning'
                  ? 'border-[#ff7f00] bg-[#fff3e6] text-[#9a4800]'
                  : 'border-[#002798]/20 bg-[#002798] text-white'
            }`}
          >
            {toastMessage.tone === 'success' ? (
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
            ) : toastMessage.tone === 'warning' ? (
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#ff7f00]" />
            ) : (
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#ff7f00]" />
            )}
            <span className="font-medium leading-snug">{toastMessage.text}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
