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
import { MODULES } from '../data/missions'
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

  const branchLabel =
    camp?.branch === 'BC' ? 'Branche Cadette' : 'Branche Moyenne'

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      {/* En-tête de bienvenue équipe de camp */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="mb-7"
      >
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-heading text-xs font-bold tracking-widest text-[#1c3566] uppercase">
            Phase 1 · Avant le camp
          </span>
          {camp && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#4a5d23] px-3 py-0.5 font-heading text-xs font-bold text-white">
              <Tent className="h-3.5 w-3.5 text-[#dce8ff]" />
              Camp {camp.code} · {branchLabel}
            </span>
          )}
        </div>

        <h1 className="mt-2 font-heading text-2xl font-bold text-[#4a5d23] sm:text-3xl">
          Bonjour {user?.prenom}, préparons le camp {camp?.code} en équipe
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-[#555c53] sm:text-base">
          Choisissez{' '}
          <strong className="text-[#1c1f2a]">
            exactement {APP_CONFIG.RULES.TOTAL_REQUIRED_MISSIONS} missions
          </strong>{' '}
          réparties sur les 6 thématiques ci-dessous, avec{' '}
          <strong className="text-[#1c1f2a]">
            au minimum 1 mission dans chaque module
          </strong>
          . Toutes vos modifications sont sauvegardées en temps réel pour tous
          les animateurs du camp{' '}
          <strong className="text-[#4a5d23]">{camp?.code}</strong>.
        </p>

        {/* Bandeau équipe collaborative du camp + accès Classement */}
        {camp && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#dfe4da] bg-white px-4 py-3 text-xs">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 font-heading font-bold text-[#4a5d23]">
                <Users className="h-4 w-4 text-[#14274e]" />
                Équipe {camp.code} ({campMembers.length}) :
              </span>
              {campMembers.map((member) => (
                <span
                  key={member.id}
                  className="inline-flex items-center gap-1 rounded-full bg-[#ecefe8] px-2.5 py-0.5 font-medium text-[#1c1f2a]"
                >
                  {member.prenom} {member.nom}
                  <span className="font-heading text-[10px] font-bold text-[#4a5d23]">
                    {member.role_scout === 'CDC' ? 'CDC' : 'Anim'}
                  </span>
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {report?.lastEditedBy && (
                <span className="text-[#555c53]">
                  Dernière modif. par{' '}
                  <strong className="text-[#1c1f2a]">
                    {report.lastEditedBy.fullName}
                  </strong>
                </span>
              )}
              <button
                type="button"
                onClick={openLeaderboard}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#eaf0f9] px-3 py-1 font-heading text-xs font-bold text-[#14274e] ring-1 ring-[#c2d2ea] transition-colors hover:bg-[#dce6f5]"
              >
                <Trophy className="h-3.5 w-3.5 text-[#14274e]" />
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
        className="mb-10 overflow-hidden rounded-[14px] border border-[#c2d2ea] border-l-4 border-l-[#14274e] bg-[#eaf0f9] p-5 sm:p-6"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#14274e] text-white">
              <BookOpen className="h-6 w-6" />
            </div>
            <div>
              <span className="inline-flex items-center gap-1 rounded-full bg-white/80 px-2.5 py-0.5 font-heading text-[11px] font-bold text-[#14274e]">
                <ClipboardList className="h-3 w-3" />
                Document de support pédagogique
              </span>
              <h2 className="mt-1 font-heading text-base font-bold text-[#1c1f2a] sm:text-lg">
                Fiche-guide : tout ce qu’il faut regarder sur vos bons de commande
              </h2>
              <p className="mt-1 text-sm text-[#14274e]">
                Bois local, gaz consigné, savons biodégradables, circuits courts,
                zéro jetable et gestion du tri — vérifiez chaque poste avant vos achats.
              </p>
            </div>
          </div>

          <button
            type="button"
            id="btn-open-support-guide"
            onClick={() => setSupportGuideOpen(true)}
            className="ei-btn ei-btn--accent shrink-0 px-5 py-2.5 text-sm"
          >
            Consulter la fiche-guide
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </motion.section>

      {/* Grille interactive des 6 modules */}
      <section aria-labelledby="hub-modules-heading">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <h2 id="hub-modules-heading" className="ei-section-title text-xl sm:text-2xl">
            Les 6 modules éco-responsables
          </h2>
          <p className="text-xs font-medium text-[#555c53]">
            Cliquez sur un module pour explorer et sélectionner vos missions
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {MODULES.map((mod, index) => {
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
                transition={{ duration: 0.35, delay: 0.06 + index * 0.04 }}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.99 }}
                onClick={() => openModuleSelection(mod.id)}
                className="ei-card group relative flex flex-col overflow-hidden text-left transition-colors hover:border-[#4a5d23]/45 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4a5d23]"
              >
                {/* Bande supérieure colorée style eeif.org */}
                <div
                  className="h-[5px] w-full"
                  style={{ backgroundColor: mod.primaryHex }}
                />

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div
                      className="flex h-12 w-12 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-105"
                      style={{
                        backgroundColor: mod.softBgHex,
                        color: mod.primaryHex,
                      }}
                    >
                      <ModuleIcon name={mod.iconName} className="h-6 w-6" />
                    </div>

                    {satisfied ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 font-heading text-xs font-bold text-emerald-800">
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                        {count} choisie{count > 1 ? 's' : ''}
                      </span>
                    ) : (
                      <span className="inline-flex items-center rounded-full bg-[#ecefe8] px-2.5 py-1 font-heading text-xs font-semibold text-[#555c53]">
                        Min. 1 requise
                      </span>
                    )}
                  </div>

                  <h3 className="mt-4 font-heading text-lg font-bold text-[#4a5d23] group-hover:text-[#39481a]">
                    {mod.label}
                  </h3>
                  <p className="mt-1.5 flex-1 text-sm text-[#555c53]">
                    {mod.subtitle}
                  </p>

                  <div className="mt-5 flex items-center justify-between border-t border-[#dfe4da] pt-4 text-xs">
                    <span className="flex items-center gap-1.5 text-[#555c53]">
                      <span>{totalAvailable} missions</span>
                      {customCount > 0 && (
                        <span className="inline-flex items-center gap-0.5 rounded-full bg-[#eaf0f9] px-2 py-0.5 font-heading text-[10px] font-bold text-[#14274e]">
                          <Sparkles className="h-2.5 w-2.5" />+{customCount}{' '}
                          perso
                        </span>
                      )}
                    </span>
                    <span className="inline-flex items-center gap-1 font-heading font-bold text-[#4a5d23] transition-transform group-hover:translate-x-0.5">
                      Ouvrir
                      <ArrowRight className="h-3.5 w-3.5 text-[#14274e]" />
                    </span>
                  </div>
                </div>
              </motion.button>
            )
          })}
        </div>
      </section>
    </div>
  )
}
