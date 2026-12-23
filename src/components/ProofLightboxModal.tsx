import { AnimatePresence, motion } from 'framer-motion'
import { Download, FileText, Video, X } from 'lucide-react'
import type { ProofFile } from '../types'
import {
  formatFileSize,
  getProofPlayableUrl,
  isImageProof,
  isVideoProof,
} from '../utils/fileProof'

interface ProofLightboxModalProps {
  proof: ProofFile | null
  onClose: () => void
}

export function ProofLightboxModal({
  proof,
  onClose,
}: ProofLightboxModalProps) {
  const isImage = Boolean(proof && isImageProof(proof) && proof.dataUrl)
  const isVideo = Boolean(proof && isVideoProof(proof))
  const playableUrl = proof ? getProofPlayableUrl(proof) : ''

  return (
    <AnimatePresence>
      {proof && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="proof-lightbox-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#1c1f2a]/70 backdrop-blur-[2px]"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="relative z-10 flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-[14px] bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between gap-3 bg-[#4a5d23] px-5 py-4 text-white">
              <div className="min-w-0">
                <p className="font-heading text-[10px] font-bold tracking-widest text-[#dce8ff] uppercase">
                  {isVideo ? 'Preuve vidéo' : 'Pièce justificative'}
                </p>
                <h2
                  id="proof-lightbox-title"
                  className="truncate font-heading text-sm font-bold text-white"
                >
                  {proof.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg p-1.5 text-white/80 hover:bg-white/15 hover:text-white"
                aria-label="Fermer l'aperçu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex flex-1 items-center justify-center overflow-auto bg-[#f6f8f4] p-5">
              {isVideo ? (
                playableUrl ? (
                  <video
                    src={playableUrl}
                    poster={proof.thumbnailUrl}
                    controls
                    playsInline
                    className="max-h-[62vh] w-full rounded-xl border border-[#dfe4da] bg-black shadow-xs"
                  />
                ) : (
                  <div className="flex flex-col items-center py-6 text-center">
                    {proof.thumbnailUrl ? (
                      <img
                        src={proof.thumbnailUrl}
                        alt={proof.name}
                        className="mb-4 max-h-56 w-auto rounded-xl border border-[#dfe4da] object-contain"
                      />
                    ) : (
                      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#eef2e6] text-[#4a5d23]">
                        <Video className="h-8 w-8" />
                      </div>
                    )}
                    <p className="font-heading text-base font-bold text-[#1c1f2a]">
                      {proof.name}
                    </p>
                    <p className="mt-1 max-w-md text-xs text-[#555c53]">
                      Vidéo enregistrée ({formatFileSize(proof.size)}). La
                      lecture directe après rechargement nécessite un stockage
                      cloud (Supabase / Firebase) pour les fichiers dépassant la
                      limite du navigateur.
                    </p>
                  </div>
                )
              ) : isImage ? (
                <img
                  src={proof.dataUrl}
                  alt={proof.name}
                  className="max-h-[62vh] w-auto rounded-xl border border-[#dfe4da] object-contain shadow-xs"
                />
              ) : (
                <div className="flex flex-col items-center py-8 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#eef2e6] text-[#4a5d23]">
                    <FileText className="h-8 w-8" />
                  </div>
                  <p className="mt-4 font-heading text-base font-bold text-[#1c1f2a]">
                    {proof.name}
                  </p>
                  <p className="mt-1 text-xs text-[#555c53]">
                    {proof.mimeType || 'Document'} · {formatFileSize(proof.size)}
                  </p>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-[#dfe4da] bg-white px-5 py-3.5 text-xs text-[#555c53]">
              <span>
                Ajouté le{' '}
                {new Date(proof.uploadedAt).toLocaleDateString('fr-FR', {
                  day: '2-digit',
                  month: 'short',
                  year: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                })}{' '}
                · {formatFileSize(proof.size)}
              </span>

              {playableUrl && (
                <a
                  href={playableUrl}
                  download={proof.name}
                  className="ei-btn ei-btn--primaire px-3.5 py-1.5 text-xs"
                >
                  <Download className="h-3.5 w-3.5" />
                  Télécharger
                </a>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
