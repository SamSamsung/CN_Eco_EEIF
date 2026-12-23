import { motion } from 'framer-motion'
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardList,
  Sparkles,
  Tent,
  Trophy,
  Users,
} from 'lucide-react'
import { APP_CONFIG } from '../config'
import { useApp } from '../context/appContextDef'
import { getModulesForBranch } from '../data/missions'
import { ModuleIcon } from './ModuleIcon'

export function BeforeCampHub() {
  const {
    user,
    camp,
    campMembers,
    report,
    validation,
    getMissionsForModule,
    openModuleSelection,
    openLeaderboard,
    setSupportGuideOpen,
  } = useApp()

  const branchModules = getModulesForBranch(camp?.branch)
  const isBc = camp?.branch === 'BC'
  const branchLabel = isBc ? 'Branche Cadette' : 'Branche Moyenne'

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      {/* En-tête de bienvenue équipe de camp */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="mb-8"
      >
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="rounded-full bg-[#eaf4ec] px-3.5 py-1 font-heading text-xs font-bold tracking-wider text-[#2e6f46] uppercase">
            Phase 1 · Avant le camp
          </span>
          {camp && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#253780] px-3.5 py-1 font-heading text-xs font-bold text-white">
              <Tent className="h-3.5 w-3.5 text-[#ff7f00]" />
              Camp {camp.code} · {branchLabel}
            </span>
          )}
        </div>

        <h1 className="mt-3 font-heading text-2xl font-bold text-[#253780] sm:text-3xl">
          Bonjour {user?.prenom}, préparons le camp {camp?.code} en équipe
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-[#55617a] sm:text-base">
          Choisissez{' '}
          <strong className="text-[#253780]">
            exactement {APP_CONFIG.RULES.TOTAL_REQUIRED_MISSIONS} missions
          </strong>{' '}
          réparties sur les {branchModules.length} thématiques ci-dessous, avec{' '}
          <strong className="text-[#253780]">
            au minimum 1 mission dans chaque module
          </strong>
          . Toutes vos modifications sont sauvegardées en temps réel pour tous
          les animateurs du camp{' '}
          <strong className="text-[#2e6f46]">{camp?.code}</strong>.
        </p>

        {/* Bandeau équipe collaborative du camp + accès Classement */}
        {camp && (
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-[22px] border border-[#253780]/8 bg-white px-5 py-3.5 text-xs shadow-xs">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 font-heading font-bold text-[#253780]">
                <Users className="h-4 w-4 text-[#2e6f46]" />
                Équipe {camp.code} ({campMembers.length}) :
              </span>
              {campMembers.map((member) => (
                <span
                  key={member.id}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#f6f8fc] px-3 py-1 font-medium text-[#253780]"
                >
                  {member.prenom} {member.nom}
                  <span className="rounded-full bg-[#eaf4ec] px-1.5 py-0.5 font-heading text-[10px] font-bold text-[#2e6f46]">
                    {member.role_scout === 'CDC' ? 'CDC' : 'Anim'}
                  </span>
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {report?.lastEditedBy && (
                <span className="text-[#55617a]">
                  Dernière modif. par{' '}
                  <strong className="text-[#253780]">
                    {report.lastEditedBy.fullName}
                  </strong>
                </span>
              )}
              <button
                type="button"
                onClick={openLeaderboard}
                className="group inline-flex items-center gap-1.5 rounded-full bg-[#fff3e6] px-3.5 py-1.5 font-heading text-xs font-bold text-[#253780] ring-1 ring-[#ff7f00]/45 transition-colors hover:bg-[#ff7f00] hover:text-white"
              >
                <Trophy className="h-3.5 w-3.5 text-[#ff7f00] transition-colors group-hover:text-white" />
                Classement {camp.branch}
              </button>
            </div>
          </div>
        )}
      </motion.div>

      {/* Bandeau d'accès rapide au Document de support (bons de commande) */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: 0.05 }}
        aria-label="Document de support pédagogique"
        className="mb-10 rounded-[28px] border border-[#ff7f00]/40 bg-[#fff3e6] p-6 shadow-[0_12px_30px_-18px_rgba(255,127,0,0.45)] sm:p-7"
      >
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-4">
            <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-[#ff7f00] text-white shadow-xs">
              <BookOpen className="h-6 w-6" />
            </div>
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/85 px-3 py-0.5 font-heading text-[11px] font-bold text-[#253780]">
                <ClipboardList className="h-3 w-3 text-[#2e6f46]" />
                Document de support pédagogique
              </span>
              <h2 className="mt-1.5 font-heading text-base font-bold text-[#253780] sm:text-lg">
                Fiche-guide : tout ce qu’il faut regarder sur vos bons de
                commande
              </h2>
              <p className="mt-1 text-sm text-[#253780]/80">
                {isBc
                  ? 'Bois local, savons biodégradables, circuits courts, zéro jetable et gestion du tri — vérifiez chaque poste avant vos achats.'
                  : 'Bois local, gaz consigné, savons biodégradables, circuits courts, zéro jetable et gestion du tri — vérifiez chaque poste avant vos achats.'}
              </p>
            </div>
          </div>

          <button
            type="button"
            id="btn-open-support-guide"
            onClick={() => setSupportGuideOpen(true)}
            className="ei-btn ei-btn--primaire shrink-0 px-5 py-3 text-sm"
          >
            Consulter la fiche-guide
            <ArrowRight className="h-4 w-4 text-[#ff7f00]" />
          </button>
        </div>
      </motion.section>

      {/* Grille interactive des modules de la branche */}
      <section aria-labelledby="hub-modules-heading">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <h2
            id="hub-modules-heading"
            className="ei-section-title text-xl sm:text-2xl"
          >
            Les {branchModules.length} modules éco-responsables
          </h2>
          <p className="text-xs font-medium text-[#55617a]">
            Cliquez sur un module pour découvrir les missions illustrées
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {branchModules.map((mod, index) => {
            const count = validation.countsByModule[mod.id]
            const totalAvailable = getMissionsForModule(mod.id).length
            const customCount = getMissionsForModule(mod.id).filter(
              (m) => m.isCustom,
            ).length
            const satisfied = count >= APP_CONFIG.RULES.MIN_MISSIONS_PER_MODULE

            return (
              <motion.button
                key={mod.id}
                id={`module-card-${mod.id}`}
                type="button"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.05 + index * 0.04 }}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.99 }}
                onClick={() => openModuleSelection(mod.id)}
                className="ei-card group relative flex flex-col p-6 text-left transition-all hover:border-[#9ad1a6] hover:shadow-[0_18px_40px_-16px_rgba(37,55,128,0.18)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2e6f46]"
              >
                <div className="flex items-start justify-between gap-3">
                  <div
                    className="flex h-13 w-13 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-105"
                    style={{
                      backgroundColor: mod.softBgHex,
                      color: mod.primaryHex,
                    }}
                  >
                    <ModuleIcon name={mod.iconName} className="h-6 w-6" />
                  </div>

                  {satisfied ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#eaf4ec] px-3 py-1 font-heading text-xs font-bold text-[#2e6f46]">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {count} choisie{count > 1 ? 's' : ''}
                    </span>
                  ) : (
                    <span className="inline-flex items-center rounded-full bg-[#f6f8fc] px-3 py-1 font-heading text-xs font-semibold text-[#55617a]">
                      Min. 1 requise
                    </span>
                  )}
                </div>

                <h3 className="mt-5 font-heading text-lg font-bold text-[#253780] transition-colors group-hover:text-[#2e6f46]">
                  {mod.label}
                </h3>
                <p className="mt-1.5 flex-1 text-sm leading-relaxed text-[#55617a]">
                  {mod.subtitle}
                </p>

                <div className="mt-6 flex items-center justify-between border-t border-[#e1e7f0] pt-4 text-xs">
                  <span className="flex items-center gap-1.5 text-[#55617a]">
                    <span>{totalAvailable} missions</span>
                    {customCount > 0 && (
                      <span className="inline-flex items-center gap-0.5 rounded-full bg-[#fff3e6] px-2.5 py-0.5 font-heading text-[10px] font-bold text-[#253780]">
                        <Sparkles className="h-2.5 w-2.5 text-[#ff7f00]" />+
                        {customCount} perso
                      </span>
                    )}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f6f8fc] px-3 py-1 font-heading font-bold text-[#253780] transition-all group-hover:bg-[#253780] group-hover:text-white">
                    Ouvrir
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </motion.button>
            )
          })}
        </div>
      </section>
    </div>
  )
}
