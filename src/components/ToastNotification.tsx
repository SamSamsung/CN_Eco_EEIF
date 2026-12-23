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
            className={`pointer-events-auto flex max-w-md items-start gap-3 rounded-[20px] border px-5 py-3.5 text-sm shadow-xl ${
              toastMessage.tone === 'success'
                ? 'border-[#a9c0a6]/40 bg-[#56705b] text-white'
                : toastMessage.tone === 'warning'
                  ? 'border-[#e8a33d] bg-[#fdf4e4] text-[#14274e]'
                  : 'border-white/15 bg-[#14274e] text-white'
            }`}
          >
            {toastMessage.tone === 'success' ? (
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#a9c0a6]" />
            ) : toastMessage.tone === 'warning' ? (
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#e8a33d]" />
            ) : (
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#e8a33d]" />
            )}
            <span className="font-medium leading-snug">
              {toastMessage.text}
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
