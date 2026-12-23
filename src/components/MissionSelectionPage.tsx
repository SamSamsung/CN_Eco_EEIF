import { AnimatePresence, motion } from 'framer-motion'
import {
  AlertCircle,
  ArrowLeft,
  BookOpen,
  Check,
  CheckCircle2,
  Plus,
  Send,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react'
import React, { useState } from 'react'
import { APP_CONFIG } from '../config'
import { useApp } from '../context/appContextDef'
import { MODULE_MAP, MODULES } from '../data/missions'
import type { ModuleId } from '../types'
import { MissionBadgeArt } from './MissionBadgeArt'
import { ModuleIcon } from './ModuleIcon'

export function MissionSelectionPage() {
  const {
    camp,
    report,
    activeModuleId,
    validation,
    getMissionsForModule,
    openModuleSelection,
    returnToHub,
    toggleMission,
    addCustomMission,
    deleteCustomMission,
    submitBeforeCampReport,
    setSupportGuideOpen,
  } = useApp()

  const currentModuleId: ModuleId = activeModuleId ?? 'bois'
  const currentTheme = MODULE_MAP[currentModuleId]
  const missions = getMissionsForModule(currentModuleId)
  const selectedIds = report?.selectedMissionIds ?? []

  // Formulaire mission personnalisée
  const [showCustomForm, setShowCustomForm] = useState(false)
  const [customTitle, setCustomTitle] = useState('')
  const [customDesc, setCustomDesc] = useState('')
  const [formError, setFormError] = useState<string | null>(null)

  const handleAddCustom = (e: React.FormEvent) => {
    e.preventDefault()
    setFormError(null)
    if (customTitle.trim().length < 3) {
      setFormError('Le titre doit contenir au moins 3 caractères.')
      return
    }
    if (customDesc.trim().length < 8) {
      setFormError('Ajoutez une courte description (au moins 8 caractères).')
      return
    }
    addCustomMission({
      moduleId: currentModuleId,
      title: customTitle,
      description: customDesc,
    })
    setCustomTitle('')
    setCustomDesc('')
    setShowCustomForm(false)
  }

  const missingModuleLabels = validation.missingModules.map(
    (id) => MODULE_MAP[id].label,
  )

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
      {/* Fil d'Ariane, statut partagé camp & raccourci fiche-guide */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            id="btn-back-to-hub"
            onClick={returnToHub}
            className="inline-flex items-center gap-2 rounded-lg bg-white/80 px-3.5 py-2 font-heading text-xs font-semibold text-[#4a5d23] ring-1 ring-[#dfe4da] backdrop-blur-xs transition-colors hover:bg-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Retour aux 6 modules
          </button>

          {camp && (
            <span className="inline-flex items-center gap-1.5 rounded-lg bg-white/80 px-3 py-2 text-xs text-[#555c53] ring-1 ring-[#dfe4da] backdrop-blur-xs">
              <strong className="font-heading text-[#4a5d23]">
                Camp {camp.code}
              </strong>
              <span>· Sauvegarde partagée</span>
              {report?.lastEditedBy && (
                <span className="hidden sm:inline">
                  (dernière modif. : {report.lastEditedBy.fullName})
                </span>
              )}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => setSupportGuideOpen(true)}
          className="inline-flex items-center gap-2 rounded-lg bg-[#eaf0f9] px-3.5 py-2 font-heading text-xs font-semibold text-[#14274e] ring-1 ring-[#c2d2ea] transition-colors hover:bg-[#dce6f5]"
        >
          <BookOpen className="h-4 w-4 text-[#14274e]" />
          Fiche bons de commande
        </button>
      </div>

      {/* Barre d'onglets des 6 modules */}
      <div
        role="tablist"
        aria-label="Modules éco-responsables"
        className="mb-6 flex gap-2 overflow-x-auto pb-2"
      >
        {MODULES.map((mod) => {
          const isActive = mod.id === currentModuleId
          const count = validation.countsByModule[mod.id]
          return (
            <button
              key={mod.id}
              id={`tab-module-${mod.id}`}
              role="tab"
              aria-selected={isActive}
              type="button"
              onClick={() => {
                openModuleSelection(mod.id)
                setShowCustomForm(false)
                setFormError(null)
              }}
              className={`relative flex shrink-0 items-center gap-2 rounded-xl border px-4 py-2.5 font-heading text-sm font-semibold transition-all ${
                isActive
                  ? 'border-transparent text-white shadow-sm'
                  : 'border-[#dfe4da] bg-white/85 text-[#1c1f2a] hover:bg-white'
              }`}
              style={
                isActive ? { backgroundColor: mod.primaryHex } : undefined
              }
            >
              <ModuleIcon name={mod.iconName} className="h-4 w-4" />
              <span>{mod.label}</span>
              <span
                className={`rounded-full px-2 py-0.5 text-[11px] font-bold tabular-nums ${
                  isActive
                    ? 'bg-white/20 text-white'
                    : count > 0
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-[#ecefe8] text-[#555c53]'
                }`}
              >
                {count}
              </span>
            </button>
          )
        })}
      </div>

      {/* Contenu du module actif avec transition Framer Motion */}
      <AnimatePresence mode="wait">
        <motion.section
          key={currentModuleId}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* En-tête thématique du module */}
          <div className="ei-card mb-6 overflow-hidden bg-white/92 backdrop-blur-xs">
            <div
              className="h-[5px] w-full"
              style={{ backgroundColor: currentTheme.primaryHex }}
            />
            <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
              <div className="flex items-start gap-4">
                <div
                  className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl"
                  style={{
                    backgroundColor: currentTheme.softBgHex,
                    color: currentTheme.primaryHex,
                  }}
                >
                  <ModuleIcon
                    name={currentTheme.iconName}
                    className="h-6 w-6"
                  />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h1 className="font-heading text-2xl font-bold text-[#1c1f2a]">
                      Module {currentTheme.label}
                    </h1>
                    {validation.countsByModule[currentModuleId] >= 1 ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 font-heading text-xs font-bold text-emerald-800">
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                        Minimum respecté ({validation.countsByModule[currentModuleId]})
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#eaf0f9] px-2.5 py-0.5 font-heading text-xs font-bold text-[#14274e]">
                        <AlertCircle className="h-3.5 w-3.5 text-[#14274e]" />
                        Sélectionnez au moins 1 mission ici
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-sm text-[#555c53]">
                    {currentTheme.subtitle}
                  </p>
                </div>
              </div>

              <button
                type="button"
                id="btn-open-custom-mission"
                onClick={() => {
                  setShowCustomForm((prev) => !prev)
                  setFormError(null)
                }}
                className="ei-btn ei-btn--secondaire shrink-0 px-4 py-2.5 text-xs"
              >
                {showCustomForm ? (
                  <>
                    <X className="h-4 w-4" />
                    Fermer le formulaire
                  </>
                ) : (
                  <>
                    <Plus className="h-4 w-4" />
                    Ajouter une mission personnalisée
                  </>
                )}
              </button>
            </div>

            {/* Formulaire dépliable d'ajout de mission personnalisée */}
            <AnimatePresence>
              {showCustomForm && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.28 }}
                  className="overflow-hidden border-t border-[#dfe4da] bg-[#f6f8f4]"
                >
                  <form
                    onSubmit={handleAddCustom}
                    className="space-y-4 p-5 sm:p-6"
                  >
                    <div className="flex items-center gap-2">
                      <Sparkles className="h-4 w-4 text-[#14274e]" />
                      <h2 className="font-heading text-sm font-bold text-[#4a5d23]">
                        Nouvelle mission personnalisée dans « {currentTheme.label} »
                      </h2>
                    </div>

                    {formError && (
                      <p className="rounded-lg border-l-4 border-[#14274e] bg-[#eaf0f9] px-3 py-2 text-xs text-[#14274e]">
                        {formError}
                      </p>
                    )}

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="custom-mission-title"
                          className="block font-heading text-xs font-semibold text-[#1c1f2a]"
                        >
                          Titre de la mission
                        </label>
                        <input
                          id="custom-mission-title"
                          type="text"
                          required
                          maxLength={90}
                          placeholder="Ex. Récupération de palettes auprès de la ferme locale"
                          value={customTitle}
                          onChange={(e) => setCustomTitle(e.target.value)}
                          className="mt-1.5 w-full rounded-[8px] border border-[#727c69]/60 bg-white px-3.5 py-2 text-sm outline-none focus:border-[#4a5d23] focus:ring-2 focus:ring-[#4a5d23]/15"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="custom-mission-desc"
                          className="block font-heading text-xs font-semibold text-[#1c1f2a]"
                        >
                          Description courte
                        </label>
                        <input
                          id="custom-mission-desc"
                          type="text"
                          required
                          maxLength={280}
                          placeholder="Ex. Contacter la ferme voisine 2 semaines avant le camp pour récupérer des palettes non traitées."
                          value={customDesc}
                          onChange={(e) => setCustomDesc(e.target.value)}
                          className="mt-1.5 w-full rounded-[8px] border border-[#727c69]/60 bg-white px-3.5 py-2 text-sm outline-none focus:border-[#4a5d23] focus:ring-2 focus:ring-[#4a5d23]/15"
                        />
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setShowCustomForm(false)}
                        className="ei-btn ei-btn--secondaire px-4 py-2 text-xs"
                      >
                        Annuler
                      </button>
                      <button
                        type="submit"
                        id="btn-submit-custom-mission"
                        className="ei-btn ei-btn--accent px-4 py-2 text-xs"
                      >
                        <Plus className="h-4 w-4" />
                        Ajouter cette mission
                      </button>
                    </div>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Liste des missions du module */}
          <div className="grid gap-4 md:grid-cols-2">
            {missions.map((mission) => {
              const isSelected = selectedIds.includes(mission.id)
              const atLimitAndUnselected =
                !isSelected &&
                validation.totalSelected >=
                  APP_CONFIG.RULES.TOTAL_REQUIRED_MISSIONS

              return (
                <motion.div
                  key={mission.id}
                  layout
                  whileHover={{ y: -2 }}
                  transition={{ duration: 0.18 }}
                  onClick={() => toggleMission(mission.id)}
                  role="checkbox"
                  aria-checked={isSelected}
                  tabIndex={0}
                  id={`mission-item-${mission.id}`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      toggleMission(mission.id)
                    }
                  }}
                  className={`relative flex cursor-pointer flex-col justify-between rounded-[14px] border p-5 transition-all select-none ${
                    isSelected
                      ? 'bg-white shadow-sm'
                      : atLimitAndUnselected
                        ? 'border-[#dfe4da] bg-white/65 opacity-75 hover:opacity-95'
                        : 'border-[#dfe4da] bg-white/92 hover:border-[#4a5d23]/45 hover:bg-white'
                  }`}
                  style={
                    isSelected
                      ? {
                          borderColor: currentTheme.primaryHex,
                          boxShadow: `0 0 0 2px ${currentTheme.primaryHex}24`,
                        }
                      : undefined
                  }
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <MissionBadgeArt
                          missionId={mission.id}
                          moduleId={mission.moduleId}
                          isCustom={mission.isCustom}
                          size="lg"
                        />
                        <div className="flex flex-wrap items-center gap-2 pt-0.5">
                          <h3 className="font-heading text-base font-bold text-[#1c1f2a]">
                            {mission.title}
                          </h3>
                          {mission.isCustom && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-[#eaf0f9] px-2.5 py-0.5 font-heading text-[10px] font-bold text-[#14274e]">
                              <Sparkles className="h-3 w-3 text-[#14274e]" />
                              Personnalisée
                            </span>
                          )}
                        </div>
                      </div>

                      <div
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2 transition-colors ${
                          isSelected
                            ? 'border-transparent text-white'
                            : 'border-[#727c69]/55 bg-white text-transparent'
                        }`}
                        style={
                          isSelected
                            ? { backgroundColor: currentTheme.primaryHex }
                            : undefined
                        }
                      >
                        <Check className="h-4 w-4" strokeWidth={3} />
                      </div>
                    </div>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#555c53]">
                      {mission.description}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-[#dfe4da]/75 pt-3 text-xs">
                    <span
                      className="font-heading font-semibold"
                      style={{
                        color: isSelected
                          ? currentTheme.primaryHex
                          : '#555c53',
                      }}
                    >
                      {isSelected
                        ? 'Mission sélectionnée'
                        : atLimitAndUnselected
                          ? 'Quota de 10 atteint'
                          : 'Cliquer pour sélectionner'}
                    </span>

                    {mission.isCustom && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation()
                          deleteCustomMission(mission.id)
                        }}
                        className="inline-flex items-center gap-1 rounded-md px-2 py-1 font-heading text-[11px] font-semibold text-red-700 hover:bg-red-50"
                        aria-label={`Supprimer ${mission.title}`}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        Supprimer
                      </button>
                    )}
                  </div>
                </motion.div>
              )
            })}
          </div>
        </motion.section>
      </AnimatePresence>

      {/* Pied de page récapitulatif & bouton de validation finale */}
      <section className="ei-card mt-8 overflow-hidden bg-white/95">
        <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div>
            <h2 className="font-heading text-base font-bold text-[#4a5d23]">
              Validation du compte rendu « Avant le camp »
            </h2>
            <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-xs">
              <span
                className={`inline-flex items-center gap-1.5 font-semibold ${
                  validation.isExactTotal ? 'text-emerald-700' : 'text-[#555c53]'
                }`}
              >
                <CheckCircle2 className="h-4 w-4" />
                Exactement {APP_CONFIG.RULES.TOTAL_REQUIRED_MISSIONS} missions (
                {validation.totalSelected}/
                {APP_CONFIG.RULES.TOTAL_REQUIRED_MISSIONS})
              </span>
              <span
                className={`inline-flex items-center gap-1.5 font-semibold ${
                  validation.allModulesSatisfied
                    ? 'text-emerald-700'
                    : 'text-[#14274e]'
                }`}
              >
                <CheckCircle2 className="h-4 w-4" />
                {validation.allModulesSatisfied
                  ? 'Minimum 1 mission respecté dans les 6 modules'
                  : `Manque min. 1 mission dans : ${missingModuleLabels.join(', ')}`}
              </span>
            </div>
          </div>

          <button
            type="button"
            id="btn-validate-report-bottom"
            disabled={!validation.canSubmit}
            onClick={submitBeforeCampReport}
            className={`ei-btn shrink-0 px-6 py-3 text-sm ${
              validation.canSubmit ? 'ei-btn--accent' : 'ei-btn--primaire'
            }`}
          >
            <Send className="h-4 w-4" />
            Valider et transmettre mon compte rendu
          </button>
        </div>
      </section>
    </div>
  )
}
