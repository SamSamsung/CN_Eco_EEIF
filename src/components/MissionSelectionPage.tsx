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
import { MODULE_MAP, getModulesForBranch } from '../data/missions'
import type { Mission, ModuleId } from '../types'
import { MissionIllustration } from './MissionIllustration'
import { ModuleIcon } from './ModuleIcon'
import {
  ReferencePhotoModal,
  ReferencePhotoTrigger,
} from './ReferencePhotoModal'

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

  const branchModules = getModulesForBranch(camp?.branch)
  const currentModuleId: ModuleId =
    !activeModuleId || (camp?.branch === 'BC' && activeModuleId === 'feu_gaz')
      ? 'bois'
      : activeModuleId
  const currentTheme = MODULE_MAP[currentModuleId]
  const missions = getMissionsForModule(currentModuleId)
  const selectedIds = report?.selectedMissionIds ?? []

  // Formulaire mission personnalisée
  const [showCustomForm, setShowCustomForm] = useState(false)
  const [customTitle, setCustomTitle] = useState('')
  const [customDesc, setCustomDesc] = useState('')
  const [formError, setFormError] = useState<string | null>(null)
  const [referenceMission, setReferenceMission] = useState<Mission | null>(null)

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
            className="inline-flex items-center gap-2 rounded-full bg-white/90 px-4 py-2 font-heading text-xs font-semibold text-[#253780] ring-1 ring-[#e1e7f0] backdrop-blur-xs transition-all hover:bg-white hover:ring-[#9ad1a6]"
          >
            <ArrowLeft className="h-4 w-4 text-[#2e6f46]" />
            Retour aux {branchModules.length} modules
          </button>

          {camp && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/85 px-4 py-2 text-xs text-[#55617a] ring-1 ring-[#e1e7f0] backdrop-blur-xs">
              <strong className="font-heading text-[#253780]">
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
          className="inline-flex items-center gap-2 rounded-full bg-[#fff3e6] px-4 py-2 font-heading text-xs font-bold text-[#253780] ring-1 ring-[#ff7f00]/45 transition-colors hover:bg-[#ff7f00] hover:text-white"
        >
          <BookOpen className="h-4 w-4" />
          Fiche bons de commande
        </button>
      </div>

      {/* Barre d'onglets des modules de la branche en pilules */}
      <div
        role="tablist"
        aria-label="Modules éco-responsables"
        className="mb-6 flex gap-2 overflow-x-auto pb-2"
      >
        {branchModules.map((mod) => {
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
              className={`relative flex shrink-0 items-center gap-2 rounded-full border px-4 py-2.5 font-heading text-xs font-semibold transition-all sm:text-sm ${
                isActive
                  ? 'border-transparent text-white shadow-sm'
                  : 'border-[#e1e7f0] bg-white/90 text-[#253780] hover:border-[#9ad1a6] hover:bg-white'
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
                    ? 'bg-white/22 text-white'
                    : count > 0
                      ? 'bg-[#eaf4ec] text-[#2e6f46]'
                      : 'bg-[#f6f8fc] text-[#55617a]'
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
          <div className="ei-card mb-7 overflow-hidden bg-white/95 backdrop-blur-xs">
            <div className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
              <div className="flex items-start gap-4">
                <div
                  className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl"
                  style={{
                    backgroundColor: currentTheme.softBgHex,
                    color: currentTheme.primaryHex,
                  }}
                >
                  <ModuleIcon
                    name={currentTheme.iconName}
                    className="h-7 w-7"
                  />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h1 className="font-heading text-2xl font-bold text-[#253780]">
                      Module {currentTheme.label}
                    </h1>
                    {validation.countsByModule[currentModuleId] >= 1 ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#eaf4ec] px-3 py-1 font-heading text-xs font-bold text-[#2e6f46]">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Minimum respecté (
                        {validation.countsByModule[currentModuleId]})
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#fff3e6] px-3 py-1 font-heading text-xs font-bold text-[#253780]">
                        <AlertCircle className="h-3.5 w-3.5 text-[#ff7f00]" />
                        Sélectionnez au moins 1 mission ici
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-sm text-[#55617a]">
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
                className="ei-btn ei-btn--secondaire shrink-0 px-5 py-2.5 text-xs"
              >
                {showCustomForm ? (
                  <>
                    <X className="h-4 w-4" />
                    Fermer le formulaire
                  </>
                ) : (
                  <>
                    <Plus className="h-4 w-4 text-[#2e6f46]" />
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
                  className="overflow-hidden border-t border-[#e1e7f0] bg-[#f6f8fc]"
                >
                  <form
                    onSubmit={handleAddCustom}
                    className="space-y-4 p-6 sm:p-7"
                  >
                    <div className="flex items-center gap-2">
                      <Sparkles className="h-4 w-4 text-[#ff7f00]" />
                      <h2 className="font-heading text-sm font-bold text-[#253780]">
                        Nouvelle mission personnalisée dans «{' '}
                        {currentTheme.label} »
                      </h2>
                    </div>

                    {formError && (
                      <p className="rounded-2xl border border-[#ff7f00]/50 bg-[#fff3e6] px-4 py-2.5 text-xs font-medium text-[#253780]">
                        {formError}
                      </p>
                    )}

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="custom-mission-title"
                          className="block font-heading text-xs font-semibold text-[#253780]"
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
                          className="ei-input mt-1.5 bg-white px-4 py-2.5 text-sm"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="custom-mission-desc"
                          className="block font-heading text-xs font-semibold text-[#253780]"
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
                          className="ei-input mt-1.5 bg-white px-4 py-2.5 text-sm"
                        />
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-end gap-2.5">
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
                        className="ei-btn ei-btn--accent px-5 py-2.5 text-xs"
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

          {/* Grille 2 colonnes de grandes cartes illustrées */}
          <div className="grid gap-6 md:grid-cols-2">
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
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.2 }}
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
                  className={`group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-[26px] border bg-white transition-all select-none ${
                    isSelected
                      ? 'shadow-[0_18px_40px_-16px_rgba(37,55,128,0.2)]'
                      : atLimitAndUnselected
                        ? 'border-[#e1e7f0] opacity-72 hover:opacity-95'
                        : 'border-[#253780]/8 shadow-[0_12px_32px_-16px_rgba(37,55,128,0.1)] hover:border-[#9ad1a6] hover:shadow-[0_18px_40px_-16px_rgba(37,55,128,0.16)]'
                  }`}
                  style={
                    isSelected
                      ? {
                          borderColor: currentTheme.primaryHex,
                          boxShadow: `0 0 0 2.5px ${currentTheme.primaryHex}30, 0 18px 40px -16px rgba(37, 55, 128, 0.22)`,
                        }
                      : undefined
                  }
                >
                  <div>
                    {/* Grande scène illustrée en tête de carte */}
                    <div className="relative p-3 pb-0">
                      <MissionIllustration
                        missionId={mission.id}
                        moduleId={mission.moduleId}
                        isCustom={mission.isCustom}
                        variant="card"
                        className="transition-transform duration-300 group-hover:scale-[1.01]"
                      />

                      {/* Pastille mission personnalisée en haut à gauche */}
                      {mission.isCustom && (
                        <span className="absolute top-6 left-6 inline-flex items-center gap-1 rounded-full bg-[#ff7f00] px-3 py-1 font-heading text-[10px] font-extrabold text-white shadow-sm">
                          <Sparkles className="h-3 w-3" />
                          Personnalisée
                        </span>
                      )}

                      {/* Coche de sélection ronde flottante en haut à droite */}
                      <div
                        className={`absolute top-6 right-6 flex h-9 w-9 items-center justify-center rounded-full border-2 shadow-sm transition-all ${
                          isSelected
                            ? 'scale-105 border-white text-white'
                            : 'border-white/90 bg-white/85 text-transparent backdrop-blur-xs group-hover:border-[#2e6f46]'
                        }`}
                        style={
                          isSelected
                            ? { backgroundColor: currentTheme.primaryHex }
                            : undefined
                        }
                      >
                        <Check className="h-4.5 w-4.5" strokeWidth={3} />
                      </div>
                    </div>

                    {/* Corps texte généreux */}
                    <div className="px-6 pt-5 pb-4">
                      <h3 className="font-heading text-lg font-bold leading-snug text-[#253780]">
                        {mission.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#55617a]">
                        {mission.description}
                      </p>
                      <ReferencePhotoTrigger
                        mission={mission}
                        onOpen={setReferenceMission}
                      />
                    </div>
                  </div>

                  {/* Pied de carte arrondi */}
                  <div className="mx-6 mb-5 flex items-center justify-between border-t border-[#e1e7f0]/80 pt-3.5 text-xs">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-heading font-semibold transition-colors ${
                        isSelected
                          ? 'bg-[#eaf4ec] text-[#2e6f46]'
                          : atLimitAndUnselected
                            ? 'bg-[#f6f8fc] text-[#55617a]'
                            : 'bg-[#f6f8fc] text-[#253780] group-hover:bg-[#253780] group-hover:text-white'
                      }`}
                    >
                      {isSelected ? (
                        <>
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          Mission sélectionnée
                        </>
                      ) : atLimitAndUnselected ? (
                        'Quota de 10 atteint'
                      ) : (
                        'Sélectionner cette mission'
                      )}
                    </span>

                    {mission.isCustom && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation()
                          deleteCustomMission(mission.id)
                        }}
                        className="inline-flex items-center gap-1 rounded-full px-3 py-1 font-heading text-[11px] font-semibold text-red-700 transition-colors hover:bg-red-50"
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
      <section className="ei-card mt-9 bg-white/95 p-6 sm:p-7">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-heading text-base font-bold text-[#253780]">
              Validation du compte rendu « Avant le camp »
            </h2>
            <div className="mt-2.5 flex flex-wrap gap-2.5 text-xs">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-semibold ${
                  validation.isExactTotal
                    ? 'bg-[#eaf4ec] text-[#2e6f46]'
                    : 'bg-[#f6f8fc] text-[#55617a]'
                }`}
              >
                <CheckCircle2 className="h-4 w-4" />
                Exactement {APP_CONFIG.RULES.TOTAL_REQUIRED_MISSIONS} missions (
                {validation.totalSelected}/
                {APP_CONFIG.RULES.TOTAL_REQUIRED_MISSIONS})
              </span>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-semibold ${
                  validation.allModulesSatisfied
                    ? 'bg-[#eaf4ec] text-[#2e6f46]'
                    : 'bg-[#fff3e6] text-[#253780]'
                }`}
              >
                <CheckCircle2 className="h-4 w-4" />
                {validation.allModulesSatisfied
                  ? `Minimum 1 mission respecté dans les ${branchModules.length} modules`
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

      <ReferencePhotoModal
        mission={referenceMission}
        onClose={() => setReferenceMission(null)}
      />
    </div>
  )
}
