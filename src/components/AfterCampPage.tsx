import { AnimatePresence, motion } from 'framer-motion'
import {
  AlertTriangle,
  Award,
  BookOpen,
  Camera,
  CheckCircle2,
  Clock,
  FileText,
  MessageSquare,
  Paperclip,
  Play,
  RotateCcw,
  Send,
  ShieldCheck,
  Sparkles,
  Trophy,
  Upload,
  Video,
  X,
} from 'lucide-react'
import React, { useMemo, useRef, useState } from 'react'
import { APP_CONFIG } from '../config'
import { useApp } from '../context/appContextDef'
import { getModulesForBranch } from '../data/missions'
import {
  COMPETITION_SEASON_YEAR,
  calculateOverallProgress,
  countPendingReviews,
  getMissionReviewEntry,
  resolveReportMissions,
} from '../services/db'
import type {
  Mission,
  MissionProgressEntry,
  ModuleTheme,
  ProofFile,
  ValidationStatus,
} from '../types'
import {
  formatFileSize,
  isImageProof,
  isVideoProof,
  processProofFile,
} from '../utils/fileProof'
import { MissionIllustration } from './MissionIllustration'
import { ModuleIcon } from './ModuleIcon'
import { ProofLightboxModal } from './ProofLightboxModal'
import { NevetBadge } from './NevetBadge'
import {
  ReferencePhotoModal,
  ReferencePhotoTrigger,
} from './ReferencePhotoModal'

const QUICK_STEPS = [25, 50, 75, 100]

type StatusFilter = 'ALL' | ValidationStatus

interface MissionProofRowProps {
  mission: Mission
  mod: ModuleTheme
  entry: MissionProgressEntry
  onSubmitProposal: (
    missionId: string,
    payload: { proposedPercent: number; proofs: ProofFile[]; cdcNote?: string },
  ) => { ok: boolean; error?: string }
  onPreviewProof: (proof: ProofFile) => void
  onPreviewReference: (mission: Mission) => void
}

function MissionProofRow({
  mission,
  mod,
  entry,
  onSubmitProposal,
  onPreviewProof,
  onPreviewReference,
}: MissionProofRowProps) {
  const [isComposerOpen, setIsComposerOpen] = useState(false)
  const [proposedPercent, setProposedPercent] = useState<number>(() =>
    Math.max(entry.proposedPercent ?? entry.validatedPercent, 25),
  )
  const [stagedProofs, setStagedProofs] = useState<ProofFile[]>([])
  const [cdcNote, setCdcNote] = useState('')
  const [isProcessingFiles, setIsProcessingFiles] = useState(false)
  const [localError, setLocalError] = useState<string | null>(null)

  const cameraInputRef = useRef<HTMLInputElement | null>(null)
  const videoInputRef = useRef<HTMLInputElement | null>(null)
  const fileInputRef = useRef<HTMLInputElement | null>(null)

  const handleFilesSelected = async (
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const fileList = e.target.files
    if (!fileList || fileList.length === 0) return
    setLocalError(null)
    setIsProcessingFiles(true)
    try {
      const processed: ProofFile[] = []
      for (const file of Array.from(fileList)) {
        const proof = await processProofFile(file)
        processed.push(proof)
      }
      setStagedProofs((prev) => [...prev, ...processed])
    } catch {
      setLocalError('Impossible de traiter un des fichiers sélectionnés.')
    } finally {
      setIsProcessingFiles(false)
      e.target.value = ''
    }
  }

  const handleRemoveStaged = (proofId: string) => {
    setStagedProofs((prev) => prev.filter((p) => p.id !== proofId))
  }

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault()
    setLocalError(null)
    if (stagedProofs.length === 0) {
      setLocalError(
        'Ajoutez au moins une photo, une vidéo ou un fichier justificatif pour proposer un avancement.',
      )
      return
    }
    const res = onSubmitProposal(mission.id, {
      proposedPercent,
      proofs: stagedProofs,
      cdcNote,
    })
    if (res.ok) {
      setStagedProofs([])
      setCdcNote('')
      setIsComposerOpen(false)
    } else if (res.error) {
      setLocalError(res.error)
    }
  }

  const wasAdjustedByQg =
    entry.validationStatus === 'VALIDEE' &&
    typeof entry.proposedPercent === 'number' &&
    entry.proposedPercent !== entry.validatedPercent

  return (
    <div
      id={`after-mission-row-${mission.id}`}
      className="p-5 transition-colors hover:bg-[#f6f8fc]/55 sm:p-6"
    >
      <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
        {/* Colonne gauche : grande illustration + infos mission + statut + justificatifs */}
        <div className="min-w-0 flex-1">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
            <MissionIllustration
              missionId={mission.id}
              moduleId={mission.moduleId}
              isCustom={mission.isCustom}
              variant="row"
            />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-heading text-base font-bold text-[#253780]">
                  {mission.title}
                </h3>

                {mission.isCustom && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#fff3e6] px-2.5 py-0.5 font-heading text-[10px] font-bold text-[#253780]">
                    <Sparkles className="h-3 w-3 text-[#ff7f00]" />
                    Personnalisée
                  </span>
                )}

                {/* Badge de statut QG clair */}
                {entry.validationStatus === 'EN_ATTENTE' && (
                  <span
                    data-status="EN_ATTENTE"
                    className="inline-flex items-center gap-1 rounded-full border border-[#ff7f00]/55 bg-[#fff3e6] px-3 py-0.5 font-heading text-[11px] font-bold text-[#253780]"
                  >
                    <Clock className="h-3 w-3 text-[#ff7f00]" />
                    En attente de validation
                  </span>
                )}

                {entry.validationStatus === 'VALIDEE' && (
                  <span
                    data-status="VALIDEE"
                    className="inline-flex items-center gap-1 rounded-full border border-[#9ad1a6]/70 bg-[#eaf4ec] px-3 py-0.5 font-heading text-[11px] font-bold text-[#2e6f46]"
                  >
                    <ShieldCheck className="h-3.5 w-3.5 text-[#2e6f46]" />
                    Validée par le QG
                  </span>
                )}

                {entry.validationStatus === 'NON_DEMARREE' && (
                  <span
                    data-status="NON_DEMARREE"
                    className="inline-flex items-center rounded-full bg-[#f6f8fc] px-3 py-0.5 font-heading text-[11px] font-semibold text-[#55617a]"
                  >
                    Aucune preuve envoyée
                  </span>
                )}
              </div>

              <p className="mt-1.5 text-sm leading-relaxed text-[#55617a]">
                {mission.description}
              </p>
              <div className="max-w-md">
                <ReferencePhotoTrigger
                  mission={mission}
                  onOpen={onPreviewReference}
                />
              </div>
            </div>
          </div>

          {/* Encart si demande en attente */}
          {entry.validationStatus === 'EN_ATTENTE' && (
            <div className="mt-4 rounded-2xl border border-[#ff7f00]/45 bg-[#fff3e6] px-4 py-3 text-xs text-[#253780]">
              <p className="font-heading font-bold text-[#253780]">
                Avancement proposé au QG :{' '}
                <span className="rounded-full bg-[#ff7f00] px-2 py-0.5 font-extrabold text-white">
                  {entry.proposedPercent ?? 0} %
                </span>{' '}
                <span className="font-medium text-[#253780]/80">
                  {entry.submittedByName
                    ? `(envoyé par ${entry.submittedByName} · en attente QG)`
                    : '(en attente de décision du QG)'}
                </span>
              </p>
              {entry.cdcNote && (
                <p className="mt-1 text-[#253780]/85">
                  Note terrain : « {entry.cdcNote} »
                </p>
              )}
            </div>
          )}

          {/* Encart si validée par le QG (avec ajustement éventuel + retour QG) */}
          {entry.validationStatus === 'VALIDEE' &&
            (wasAdjustedByQg || entry.qgFeedback) && (
              <div className="mt-4 rounded-2xl border border-[#9ad1a6]/65 bg-[#eaf4ec] px-4 py-3 text-xs text-[#253780]">
                {wasAdjustedByQg && (
                  <p className="font-heading font-bold text-[#253780]">
                    Ajusté par le QG : vous aviez proposé{' '}
                    <span className="underline">{entry.proposedPercent} %</span>{' '}
                    → validé officiellement à{' '}
                    <span className="font-extrabold text-[#2e6f46]">
                      {entry.validatedPercent} %
                    </span>
                  </p>
                )}
                {entry.qgFeedback && (
                  <p className="mt-1 flex items-start gap-1.5 text-[#253780]/85">
                    <MessageSquare className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2e6f46]" />
                    <span>Retour QG : « {entry.qgFeedback} »</span>
                  </p>
                )}
              </div>
            )}

          {/* Miniatures des preuves déjà transmises */}
          {entry.proofs.length > 0 && (
            <div className="mt-3.5 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#55617a]">
                <Paperclip className="h-3.5 w-3.5 text-[#2e6f46]" />
                {entry.proofs.length} justificatif
                {entry.proofs.length > 1 ? 's' : ''} :
              </span>
              {entry.proofs.map((proof) => {
                const isImg = Boolean(isImageProof(proof) && proof.dataUrl)
                const isVid = isVideoProof(proof)
                return (
                  <button
                    key={proof.id}
                    type="button"
                    onClick={() => onPreviewProof(proof)}
                    className="group inline-flex items-center gap-2 rounded-full border border-[#e1e7f0] bg-white px-3 py-1 text-xs font-medium text-[#253780] transition-all hover:border-[#2e6f46] hover:bg-[#eaf4ec]/50"
                  >
                    {isVid ? (
                      proof.thumbnailUrl ? (
                        <span className="relative h-5 w-7 overflow-hidden rounded-full bg-black">
                          <img
                            src={proof.thumbnailUrl}
                            alt={proof.name}
                            className="h-full w-full object-cover opacity-80"
                          />
                          <Play className="absolute inset-0 m-auto h-2.5 w-2.5 fill-white text-white" />
                        </span>
                      ) : (
                        <Video className="h-3.5 w-3.5 text-[#ff7f00]" />
                      )
                    ) : isImg ? (
                      <img
                        src={proof.dataUrl}
                        alt={proof.name}
                        className="h-5 w-7 rounded-full object-cover"
                      />
                    ) : (
                      <FileText className="h-3.5 w-3.5 text-[#2e6f46]" />
                    )}
                    <span className="max-w-[140px] truncate">{proof.name}</span>
                  </button>
                )
              })}
            </div>
          )}
        </div>

        {/* Colonne droite : jauge officielle validée par le QG + bouton déclarer */}
        <div className="w-full shrink-0 rounded-[22px] border border-[#e1e7f0] bg-[#f6f8fc] p-4 lg:w-[300px]">
          <div className="flex items-baseline justify-between gap-2">
            <span className="font-heading text-xs font-semibold text-[#55617a]">
              Avancement validé QG
            </span>
            <span
              id={`progress-value-${mission.id}`}
              className="font-heading text-xl font-extrabold tabular-nums"
              style={{ color: mod.primaryHex }}
            >
              {entry.validatedPercent}%
            </span>
          </div>

          {/* Barre officielle en lecture seule */}
          <div className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-[#e1e7f0]">
            <motion.div
              className="h-full rounded-full"
              animate={{ width: `${entry.validatedPercent}%` }}
              transition={{ duration: 0.35 }}
              style={{ backgroundColor: mod.primaryHex }}
            />
          </div>

          {entry.validationStatus === 'EN_ATTENTE' &&
            typeof entry.proposedPercent === 'number' && (
              <p className="mt-2 text-[11px] font-semibold text-[#253780]">
                En attente QG :{' '}
                <span className="text-[#e57000]">
                  {entry.proposedPercent} % proposé
                </span>
              </p>
            )}

          <button
            type="button"
            id={`btn-propose-progress-${mission.id}`}
            onClick={() => {
              setIsComposerOpen((prev) => !prev)
              setLocalError(null)
              setProposedPercent(
                Math.max(entry.proposedPercent ?? entry.validatedPercent, 25),
              )
            }}
            className={`ei-btn mt-4 w-full py-2.5 text-xs ${
              isComposerOpen ? 'ei-btn--secondaire' : 'ei-btn--primaire'
            }`}
          >
            {isComposerOpen ? (
              <>
                <X className="h-3.5 w-3.5" />
                Fermer
              </>
            ) : (
              <>
                <Camera className="h-3.5 w-3.5 text-[#ff7f00]" />
                {entry.validationStatus === 'NON_DEMARREE'
                  ? 'Envoyer une preuve & déclarer'
                  : 'Mettre à jour avec une preuve'}
              </>
            )}
          </button>
        </div>
      </div>

      {/* Panneau de soumission avec upload photo / caméra vidéo directe / fichier obligatoire */}
      <AnimatePresence>
        {isComposerOpen && (
          <motion.form
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            onSubmit={handleSend}
            className="mt-5 overflow-hidden rounded-[24px] border border-[#9ad1a6]/75 bg-white shadow-sm"
          >
            <div className="border-b border-[#e1e7f0] bg-[#eaf4ec]/65 px-5 py-3.5">
              <p className="font-heading text-xs font-bold text-[#253780]">
                Proposer un nouvel avancement au QG (justificatif obligatoire)
              </p>
              <p className="mt-0.5 text-[11px] text-[#55617a]">
                Prenez une photo, filmez une vidéo ou importez un fichier : le
                QG examinera vos preuves pour valider ou ajuster le pourcentage.
              </p>
            </div>

            <div className="space-y-4 p-5">
              {localError && (
                <div className="rounded-2xl border border-[#ff7f00]/55 bg-[#fff3e6] px-4 py-2.5 text-xs font-medium text-[#253780]">
                  {localError}
                </div>
              )}

              {/* Étape 1 : Pourcentage proposé */}
              <div>
                <div className="flex items-center justify-between">
                  <label
                    htmlFor={`proposal-slider-${mission.id}`}
                    className="font-heading text-xs font-bold text-[#253780]"
                  >
                    1. Avancement que vous estimez avoir atteint
                  </label>
                  <span
                    className="font-heading text-lg font-extrabold tabular-nums"
                    style={{ color: mod.primaryHex }}
                  >
                    {proposedPercent}%
                  </span>
                </div>

                <input
                  id={`proposal-slider-${mission.id}`}
                  type="range"
                  min={5}
                  max={100}
                  step={5}
                  value={proposedPercent}
                  onChange={(e) => setProposedPercent(Number(e.target.value))}
                  className="ei-slider mt-2 w-full"
                  style={
                    {
                      '--slider-accent': mod.primaryHex,
                      background: `linear-gradient(to right, ${mod.primaryHex} 0%, ${mod.primaryHex} ${proposedPercent}%, #e1e7f0 ${proposedPercent}%, #e1e7f0 100%)`,
                    } as React.CSSProperties
                  }
                />

                <div className="mt-2.5 flex flex-wrap gap-2">
                  {QUICK_STEPS.map((step) => (
                    <button
                      key={step}
                      type="button"
                      onClick={() => setProposedPercent(step)}
                      className={`rounded-full px-3.5 py-1 font-heading text-xs font-bold transition-all ${
                        proposedPercent === step
                          ? 'text-white shadow-xs'
                          : 'bg-[#f6f8fc] text-[#55617a] hover:bg-[#eaf4ec] hover:text-[#253780]'
                      }`}
                      style={
                        proposedPercent === step
                          ? { backgroundColor: mod.primaryHex }
                          : undefined
                      }
                    >
                      {step}%
                    </button>
                  ))}
                </div>
              </div>

              {/* Étape 2 : Prise de photo, caméra vidéo directe ou import de fichiers (OBLIGATOIRE) */}
              <div>
                <p className="font-heading text-xs font-bold text-[#253780]">
                  2. Preuve photo, vidéo ou fichier justificatif{' '}
                  <span className="text-[#2e6f46]">(obligatoire)</span>
                </p>

                <input
                  ref={cameraInputRef}
                  id={`camera-input-${mission.id}`}
                  type="file"
                  accept="image/*"
                  capture="environment"
                  onChange={handleFilesSelected}
                  className="hidden"
                />
                <input
                  ref={videoInputRef}
                  id={`video-input-${mission.id}`}
                  type="file"
                  accept="video/*"
                  capture="environment"
                  onChange={handleFilesSelected}
                  className="hidden"
                />
                <input
                  ref={fileInputRef}
                  id={`file-input-${mission.id}`}
                  type="file"
                  accept="image/*,video/*,.pdf,.doc,.docx,.txt"
                  multiple
                  onChange={handleFilesSelected}
                  className="hidden"
                />

                <div className="mt-2.5 flex flex-wrap gap-2">
                  <button
                    type="button"
                    id={`btn-add-photo-${mission.id}`}
                    onClick={() => cameraInputRef.current?.click()}
                    disabled={isProcessingFiles}
                    className="ei-btn ei-btn--secondaire px-4 py-2 text-xs"
                  >
                    <Camera className="h-4 w-4 text-[#2e6f46]" />
                    Prendre une photo
                  </button>
                  <button
                    type="button"
                    id={`btn-add-video-${mission.id}`}
                    onClick={() => videoInputRef.current?.click()}
                    disabled={isProcessingFiles}
                    className="ei-btn ei-btn--secondaire px-4 py-2 text-xs"
                  >
                    <Video className="h-4 w-4 text-[#ff7f00]" />
                    Prendre une vidéo
                  </button>
                  <button
                    type="button"
                    id={`btn-add-file-${mission.id}`}
                    onClick={() => fileInputRef.current?.click()}
                    disabled={isProcessingFiles}
                    className="ei-btn ei-btn--secondaire px-4 py-2 text-xs"
                  >
                    <Upload className="h-4 w-4 text-[#253780]" />
                    Importer des fichiers
                  </button>
                </div>

                {stagedProofs.length > 0 ? (
                  <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                    {stagedProofs.map((proof) => {
                      const isImg = Boolean(
                        isImageProof(proof) && proof.dataUrl,
                      )
                      const isVid = isVideoProof(proof)
                      return (
                        <div
                          key={proof.id}
                          className="flex items-center justify-between gap-2 rounded-2xl border border-[#e1e7f0] bg-[#f6f8fc] p-2.5"
                        >
                          <div className="flex min-w-0 items-center gap-2.5">
                            {isVid ? (
                              proof.thumbnailUrl ? (
                                <div className="relative h-10 w-12 shrink-0 overflow-hidden rounded-xl bg-black">
                                  <img
                                    src={proof.thumbnailUrl}
                                    alt={proof.name}
                                    className="h-full w-full object-cover opacity-80"
                                  />
                                  <Play className="absolute inset-0 m-auto h-4 w-4 fill-white text-white" />
                                </div>
                              ) : (
                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#fff3e6] text-[#ff7f00]">
                                  <Video className="h-5 w-5" />
                                </div>
                              )
                            ) : isImg ? (
                              <img
                                src={proof.dataUrl}
                                alt={proof.name}
                                className="h-10 w-12 shrink-0 rounded-xl object-cover"
                              />
                            ) : (
                              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#eaf4ec] text-[#2e6f46]">
                                <FileText className="h-5 w-5" />
                              </div>
                            )}
                            <div className="min-w-0">
                              <p className="truncate text-xs font-semibold text-[#253780]">
                                {proof.name}
                              </p>
                              <p className="text-[10px] text-[#55617a]">
                                {isVid ? 'Vidéo · ' : ''}
                                {formatFileSize(proof.size)}
                              </p>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleRemoveStaged(proof.id)}
                            className="rounded-full p-1.5 text-[#55617a] transition-colors hover:bg-red-50 hover:text-red-700"
                            aria-label={`Retirer ${proof.name}`}
                          >
                            <X className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      )
                    })}
                  </div>
                ) : (
                  <p className="mt-2.5 text-[11px] text-[#55617a]">
                    {isProcessingFiles
                      ? 'Traitement du média en cours…'
                      : 'Ajoutez au moins une photo, une vidéo ou un document (bon de commande, facture, preuve terrain…) pour activer l’envoi.'}
                  </p>
                )}
              </div>

              {/* Étape 3 : Note terrain optionnelle */}
              <div>
                <label
                  htmlFor={`cdc-note-${mission.id}`}
                  className="block font-heading text-xs font-bold text-[#253780]"
                >
                  3. Précision pour le QG{' '}
                  <span className="font-normal text-[#55617a]">
                    (optionnel)
                  </span>
                </label>
                <input
                  id={`cdc-note-${mission.id}`}
                  type="text"
                  maxLength={240}
                  placeholder="Ex. Photos prises après le montage des installations des 4 équipes…"
                  value={cdcNote}
                  onChange={(e) => setCdcNote(e.target.value)}
                  className="ei-input mt-1.5 px-4 py-2.5 text-sm"
                />
              </div>

              <div className="flex flex-wrap items-center justify-end gap-2.5 border-t border-[#e1e7f0] pt-4">
                <button
                  type="button"
                  onClick={() => setIsComposerOpen(false)}
                  className="ei-btn ei-btn--secondaire px-4 py-2 text-xs"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  id={`btn-send-proposal-${mission.id}`}
                  disabled={stagedProofs.length === 0 || isProcessingFiles}
                  className="ei-btn ei-btn--accent px-5 py-2.5 text-xs"
                >
                  <Send className="h-3.5 w-3.5" />
                  Envoyer au QG ({proposedPercent}%)
                </button>
              </div>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  )
}

export function AfterCampPage() {
  const {
    camp,
    campMembers,
    report,
    submitProgressProposal,
    resetToBeforeCamp,
    openLeaderboard,
    setSupportGuideOpen,
  } = useApp()

  const [showResetModal, setShowResetModal] = useState(false)
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('ALL')
  const [previewProof, setPreviewProof] = useState<ProofFile | null>(null)
  const [referenceMission, setReferenceMission] = useState<Mission | null>(null)

  const resolvedMissions = useMemo(
    () => (report ? resolveReportMissions(report) : []),
    [report],
  )

  const overallProgress = useMemo(
    () => (report ? calculateOverallProgress(report) : 0),
    [report],
  )

  const pendingCount = useMemo(
    () => (report ? countPendingReviews(report) : 0),
    [report],
  )

  const statusCounts = useMemo(() => {
    if (!report) return { VALIDEE: 0, EN_ATTENTE: 0, NON_DEMARREE: 0 }
    let validated = 0
    let pending = 0
    let notStarted = 0
    for (const m of resolvedMissions) {
      const st = getMissionReviewEntry(report, m.id).validationStatus
      if (st === 'VALIDEE') validated += 1
      else if (st === 'EN_ATTENTE') pending += 1
      else notStarted += 1
    }
    return {
      VALIDEE: validated,
      EN_ATTENTE: pending,
      NON_DEMARREE: notStarted,
    }
  }, [report, resolvedMissions])

  const completedCount = useMemo(() => {
    if (!report) return 0
    return resolvedMissions.filter(
      (m) => getMissionReviewEntry(report, m.id).validatedPercent === 100,
    ).length
  }, [report, resolvedMissions])

  const branchModules = useMemo(
    () => getModulesForBranch(camp?.branch),
    [camp],
  )

  const groupedByModule = useMemo(() => {
    if (!report) return []
    return branchModules
      .map((mod) => ({
        module: mod,
        missions: resolvedMissions.filter((m) => {
          if (m.moduleId !== mod.id) return false
          if (statusFilter === 'ALL') return true
          return (
            getMissionReviewEntry(report, m.id).validationStatus ===
            statusFilter
          )
        }),
      }))
      .filter((group) => group.missions.length > 0)
  }, [report, branchModules, resolvedMissions, statusFilter])

  if (!report) return null

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      {/* Bandeau célébration si le camp est Labélisé Éco par le QG */}
      {report.ecoLabeled && camp && (
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          id="camp-eco-label-banner"
          className="relative mb-7 overflow-hidden rounded-[30px] bg-gradient-to-r from-[#253780] via-[#274c6b] to-[#2e6f46] p-6 text-white shadow-[0_20px_50px_-22px_rgba(37,55,128,0.55)] sm:p-7"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-12 -right-12 h-48 w-48 rounded-full bg-[#ff7f00]/20 blur-2xl"
          />
          <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <NevetBadge
                year={report.ecoLabelYear ?? COMPETITION_SEASON_YEAR}
                campCode={camp.code}
                size="lg"
              />
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ff7f00] px-3 py-1 font-heading text-[11px] font-extrabold text-white">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Camp Labélisé Éco par le QG EEIF
                </span>
                <h2 className="mt-2 font-heading text-lg font-bold text-white sm:text-xl">
                  Félicitations au camp {camp.code} · Écusson Nevet{' '}
                  {report.ecoLabelYear ?? COMPETITION_SEASON_YEAR} débloqué !
                </h2>
                <p className="mt-1 text-xs text-white/88 sm:text-sm">
                  Votre compte camp est officiellement labélisé Éco par le QG et
                  tous les animateurs de l’équipe (
                  {campMembers.map((m) => `${m.prenom} ${m.nom}`).join(', ')})
                  reçoivent l’écusson{' '}
                  <strong className="text-[#ff7f00]">
                    Nevet {report.ecoLabelYear ?? COMPETITION_SEASON_YEAR}
                  </strong>
                  .
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={openLeaderboard}
              className="ei-btn ei-btn--accent shrink-0 px-5 py-2.5 text-xs"
            >
              <Trophy className="h-4 w-4" />
              Voir le classement {camp.branch}
            </button>
          </div>
        </motion.section>
      )}

      {/* En-tête Phase Après le camp */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="ei-card mb-7 p-6 sm:p-8"
      >
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              {camp && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#253780] px-3.5 py-1 font-heading text-xs font-bold text-white">
                  Camp {camp.code} ·{' '}
                  {camp.branch === 'BC'
                    ? 'Branche Cadette'
                    : 'Branche Moyenne'}
                </span>
              )}
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#eaf4ec] px-3.5 py-1 font-heading text-xs font-bold text-[#2e6f46]">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Compte rendu transmis au QG EEIF
              </span>
              {pendingCount > 0 && (
                <span
                  id="cdc-pending-badge"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#ff7f00]/55 bg-[#fff3e6] px-3.5 py-1 font-heading text-xs font-bold text-[#253780]"
                >
                  <Clock className="h-3.5 w-3.5 text-[#ff7f00]" />
                  {pendingCount} en attente de validation QG
                </span>
              )}
            </div>

            <h1 className="mt-3.5 font-heading text-2xl font-bold text-[#253780] sm:text-3xl">
              Suivi d’avancement · Après le camp ({camp?.code})
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-[#55617a]">
              {camp?.groupeLocal ? `${camp.groupeLocal} · ` : ''}Équipe (
              {campMembers.map((m) => `${m.prenom} ${m.nom}`).join(', ')}) ·
              Pour faire évoluer la jauge d’une mission,{' '}
              <strong className="text-[#253780]">
                ajoutez une photo, une vidéo ou un fichier justificatif
              </strong>
              . Le QG examine vos preuves et valide ou ajuste votre avancement
              officiel.
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={openLeaderboard}
                className="ei-btn ei-btn--accent px-4 py-2.5 text-xs"
              >
                <Trophy className="h-3.5 w-3.5" />
                Classement {camp?.branch} ({overallProgress} / 100)
              </button>
              <button
                type="button"
                id="btn-reset-before-camp"
                onClick={() => setShowResetModal(true)}
                className="ei-btn ei-btn--secondaire px-4 py-2.5 text-xs"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Réinitialiser et revenir à « Avant le camp »
              </button>
            </div>
          </div>

          {/* Jauge de progression globale (note / 100 officielle validée QG) */}
          <div className="w-full rounded-[24px] border border-[#e1e7f0] bg-[#f6f8fc] p-5 lg:w-[340px]">
            <div className="flex items-baseline justify-between">
              <span className="font-heading text-xs font-bold tracking-wide text-[#55617a] uppercase">
                Note globale · Validée QG
              </span>
              <motion.span
                key={overallProgress}
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                id="after-camp-overall-progress"
                className="font-heading text-3xl font-extrabold text-[#253780] tabular-nums"
              >
                {overallProgress}
                <span className="text-sm font-bold text-[#55617a]">/100</span>
              </motion.span>
            </div>

            <div className="mt-3 h-3 w-full overflow-hidden rounded-full bg-[#e1e7f0]">
              <motion.div
                className="h-full rounded-full"
                animate={{
                  width: `${overallProgress}%`,
                  backgroundColor:
                    overallProgress === 100
                      ? '#2e6f46'
                      : overallProgress >= 50
                        ? '#2e6f46'
                        : '#ff7f00',
                }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>

            <div className="mt-3.5 flex items-center justify-between text-xs text-[#55617a]">
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#253780]">
                <Award className="h-4 w-4 text-[#ff7f00]" />
                {completedCount}/{resolvedMissions.length} à 100 %
              </span>
              <button
                type="button"
                onClick={() => setSupportGuideOpen(true)}
                className="inline-flex items-center gap-1 font-heading font-semibold text-[#2e6f46] hover:underline"
              >
                <BookOpen className="h-3.5 w-3.5" />
                Fiche-guide
              </button>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Filtres de statut en pilules */}
      <div className="mb-6 flex flex-wrap items-center gap-2">
        {(
          [
            {
              id: 'ALL',
              label: `Toutes (${resolvedMissions.length})`,
            },
            {
              id: 'EN_ATTENTE',
              label: `En attente de validation (${statusCounts.EN_ATTENTE})`,
            },
            {
              id: 'VALIDEE',
              label: `Validée par le QG (${statusCounts.VALIDEE})`,
            },
            {
              id: 'NON_DEMARREE',
              label: `Sans preuve (${statusCounts.NON_DEMARREE})`,
            },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setStatusFilter(tab.id)}
            className={`rounded-full px-4 py-2 font-heading text-xs font-semibold transition-all ${
              statusFilter === tab.id
                ? 'bg-[#253780] text-white shadow-xs'
                : 'bg-white text-[#55617a] ring-1 ring-[#e1e7f0] hover:text-[#253780]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Liste des 10 missions regroupées par module */}
      {groupedByModule.length === 0 ? (
        <div className="ei-card p-10 text-center text-sm text-[#55617a]">
          Aucune mission dans ce filtre de validation.
        </div>
      ) : (
        <div className="space-y-7">
          {groupedByModule.map(({ module: mod, missions }) => {
            const moduleAvg = Math.round(
              missions.reduce(
                (sum, m) =>
                  sum + getMissionReviewEntry(report, m.id).validatedPercent,
                0,
              ) / missions.length,
            )

            return (
              <section
                key={mod.id}
                aria-labelledby={`after-module-${mod.id}`}
                className="ei-card overflow-hidden"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e1e7f0] bg-[#f6f8fc]/85 px-5 py-4 sm:px-6">
                  <div className="flex items-center gap-3.5">
                    <div
                      className="flex h-11 w-11 items-center justify-center rounded-2xl"
                      style={{
                        backgroundColor: mod.softBgHex,
                        color: mod.primaryHex,
                      }}
                    >
                      <ModuleIcon name={mod.iconName} className="h-5 w-5" />
                    </div>
                    <div>
                      <h2
                        id={`after-module-${mod.id}`}
                        className="font-heading text-base font-bold text-[#253780] sm:text-lg"
                      >
                        {mod.label}
                      </h2>
                      <p className="text-xs text-[#55617a]">
                        {missions.length} mission{missions.length > 1 ? 's' : ''}
                      </p>
                    </div>
                  </div>

                  <span
                    className="rounded-full px-3.5 py-1 font-heading text-xs font-bold tabular-nums"
                    style={{
                      backgroundColor: mod.softBgHex,
                      color: mod.textHex,
                    }}
                  >
                    Validé QG : {moduleAvg}%
                  </span>
                </div>

                <div className="divide-y divide-[#e1e7f0]">
                  {missions.map((mission) => (
                    <MissionProofRow
                      key={mission.id}
                      mission={mission}
                      mod={mod}
                      entry={getMissionReviewEntry(report, mission.id)}
                      onSubmitProposal={submitProgressProposal}
                      onPreviewProof={setPreviewProof}
                      onPreviewReference={setReferenceMission}
                    />
                  ))}
                </div>
              </section>
            )
          })}
        </div>
      )}

      {/* Note de bas de page */}
      <p className="mt-8 text-center text-xs text-[#55617a]">
        {APP_CONFIG.APP_NAME} · Vos justificatifs sont transmis instantanément
        au QG {APP_CONFIG.ORGANIZATION_SHORT} pour validation.
      </p>

      {/* Modale d'aperçu d'une preuve photo / vidéo / document */}
      <ProofLightboxModal
        proof={previewProof}
        onClose={() => setPreviewProof(null)}
      />

      {/* Modale d'aperçu photo d'exemple terrain */}
      <ReferencePhotoModal
        mission={referenceMission}
        onClose={() => setReferenceMission(null)}
      />

      {/* Modale de confirmation de réinitialisation */}
      <AnimatePresence>
        {showResetModal && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="reset-modal-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowResetModal(false)}
              className="fixed inset-0 bg-[#253780]/55 backdrop-blur-[3px]"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.22 }}
              className="relative z-10 w-full max-w-md overflow-hidden rounded-[28px] bg-white p-6 shadow-2xl sm:p-7"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#fff3e6] text-[#ff7f00]">
                  <AlertTriangle className="h-6 w-6" />
                </div>
                <button
                  type="button"
                  onClick={() => setShowResetModal(false)}
                  className="rounded-full p-2 text-[#55617a] transition-colors hover:bg-[#f6f8fc] hover:text-[#253780]"
                  aria-label="Fermer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <h2
                id="reset-modal-title"
                className="mt-4 font-heading text-lg font-bold text-[#253780]"
              >
                Réinitialiser et revenir à « Avant le camp » ?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#55617a]">
                Cette action remettra votre compte rendu en statut{' '}
                <strong className="text-[#253780]">En cours</strong>, effacera
                votre sélection actuelle de 10 missions ainsi que vos preuves et
                jauges d’avancement, et vous renverra au choix des{' '}
                {branchModules.length} modules.
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-end gap-2.5">
                <button
                  type="button"
                  id="btn-cancel-reset-before-camp"
                  onClick={() => setShowResetModal(false)}
                  className="ei-btn ei-btn--secondaire px-4 py-2 text-xs"
                >
                  Annuler
                </button>
                <button
                  type="button"
                  id="btn-confirm-reset-before-camp"
                  onClick={() => {
                    setShowResetModal(false)
                    resetToBeforeCamp()
                  }}
                  className="ei-btn ei-btn--accent px-5 py-2.5 text-xs"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Confirmer la réinitialisation
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}
