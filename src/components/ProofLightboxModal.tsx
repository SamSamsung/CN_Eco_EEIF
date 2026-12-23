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
            className="fixed inset-0 bg-[#253780]/65 backdrop-blur-[3px]"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.22 }}
            className="relative z-10 flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-[28px] bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between gap-3 bg-[#253780] px-6 py-4 text-white">
              <div className="min-w-0">
                <p className="font-heading text-[10px] font-bold tracking-widest text-[#ff7f00] uppercase">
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
                className="rounded-full bg-white/10 p-2 text-white/85 transition-colors hover:bg-white/20 hover:text-white"
                aria-label="Fermer l'aperçu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex flex-1 items-center justify-center overflow-auto bg-[#f6f8fc] p-6">
              {isVideo ? (
                playableUrl ? (
                  <video
                    src={playableUrl}
                    poster={proof.thumbnailUrl}
                    controls
                    playsInline
                    className="max-h-[62vh] w-full rounded-2xl border border-[#e1e7f0] bg-black shadow-xs"
                  />
                ) : (
                  <div className="flex flex-col items-center py-6 text-center">
                    {proof.thumbnailUrl ? (
                      <img
                        src={proof.thumbnailUrl}
                        alt={proof.name}
                        className="mb-4 max-h-56 w-auto rounded-2xl border border-[#e1e7f0] object-contain"
                      />
                    ) : (
                      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#eaf4ec] text-[#2e6f46]">
                        <Video className="h-8 w-8" />
                      </div>
                    )}
                    <p className="font-heading text-base font-bold text-[#253780]">
                      {proof.name}
                    </p>
                    <p className="mt-1 max-w-md text-xs text-[#55617a]">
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
                  className="max-h-[62vh] w-auto rounded-2xl border border-[#e1e7f0] object-contain shadow-xs"
                />
              ) : (
                <div className="flex flex-col items-center py-8 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#eaf4ec] text-[#2e6f46]">
                    <FileText className="h-8 w-8" />
                  </div>
                  <p className="mt-4 font-heading text-base font-bold text-[#253780]">
                    {proof.name}
                  </p>
                  <p className="mt-1 text-xs text-[#55617a]">
                    {proof.mimeType || 'Document'} · {formatFileSize(proof.size)}
                  </p>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-[#e1e7f0] bg-white px-6 py-4 text-xs text-[#55617a]">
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
                  className="ei-btn ei-btn--primaire px-4 py-2 text-xs"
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
