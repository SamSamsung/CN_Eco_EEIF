import { motion } from 'framer-motion'
import {
  ArrowLeft,
  Award,
  CheckCircle2,
  Clock,
  Crown,
  Leaf,
  Medal,
  ShieldCheck,
  Sparkles,
  Tent,
  Trophy,
  Users,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import { APP_CONFIG } from '../config'
import { useApp } from '../context/appContextDef'
import {
  COMPETITION_SEASON_YEAR,
  sortBranchLeaderboard,
} from '../services/db'
import type { CampBranch, CampWithReport } from '../types'
import { RoutardBadge } from './RoutardBadge'

const BRANCH_INFO: Record<
  CampBranch,
  { code: CampBranch; label: string; ages: string; desc: string }
> = {
  BC: {
    code: 'BC',
    label: 'Branche Cadette',
    ages: '8 – 11 ans · Bâtisseurs',
    desc: 'Classement officiel des camps BC sur 100',
  },
  BM: {
    code: 'BM',
    label: 'Branche Moyenne',
    ages: '11 – 16 ans · Éclaireurs',
    desc: 'Classement officiel des camps BM sur 100',
  },
}

function getRankStyle(rank: number) {
  if (rank === 1) {
    return {
      bar: '#14274e',
      badgeBg: 'bg-[#eaf0f9] border-[#14274e] text-[#14274e]',
      label: '1er',
    }
  }
  if (rank === 2) {
    return {
      bar: '#4a5d23',
      badgeBg: 'bg-[#eef2e6] border-[#4a5d23]/30 text-[#4a5d23]',
      label: '2e',
    }
  }
  if (rank === 3) {
    return {
      bar: '#9a5b25',
      badgeBg: 'bg-amber-50 border-amber-300 text-amber-900',
      label: '3e',
    }
  }
  return {
    bar: '#cbd5e1',
    badgeBg: 'bg-[#ecefe8] border-[#dfe4da] text-[#555c53]',
    label: `${rank}e`,
  }
}

export function LeaderboardPage() {
  const {
    user,
    camp,
    allCampReports,
    closeLeaderboard,
    toggleCampEcoLabel,
  } = useApp()

  const [selectedBranch, setSelectedBranch] = useState<CampBranch>(
    () => camp?.branch ?? 'BC',
  )

  const isQg = user?.role_scout === 'QG_ADMIN'

  const bcRanking = useMemo(
    () => sortBranchLeaderboard(allCampReports, 'BC'),
    [allCampReports],
  )
  const bmRanking = useMemo(
    () => sortBranchLeaderboard(allCampReports, 'BM'),
    [allCampReports],
  )

  const activeRanking: CampWithReport[] =
    selectedBranch === 'BC' ? bcRanking : bmRanking
  const podium = activeRanking.slice(0, 3)

  // Position personnelle du camp connecté dans sa propre branche
  const myBranchRanking = camp?.branch === 'BC' ? bcRanking : bmRanking
  const myStanding = useMemo(() => {
    if (!camp) return null
    const index = myBranchRanking.findIndex((item) => item.camp.id === camp.id)
    if (index === -1) return null
    const entry = myBranchRanking[index]
    const leaderScore = myBranchRanking[0]?.overallProgress ?? 0
    return {
      rank: index + 1,
      total: myBranchRanking.length,
      entry,
      gapToFirst: Math.max(0, leaderScore - entry.overallProgress),
    }
  }, [camp, myBranchRanking])

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      {/* Retour */}
      <div className="mb-5">
        <button
          type="button"
          id="btn-close-leaderboard"
          onClick={closeLeaderboard}
          className="inline-flex items-center gap-2 rounded-lg bg-white px-3.5 py-2 font-heading text-xs font-semibold text-[#4a5d23] ring-1 ring-[#dfe4da] transition-colors hover:bg-[#eef2e6]/50"
        >
          <ArrowLeft className="h-4 w-4" />
          {isQg ? 'Retour au tableau de bord QG' : `Retour au camp ${camp?.code ?? ''}`}
        </button>
      </div>

      {/* En-tête Compétition Inter-Camps */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="mb-8 overflow-hidden rounded-[14px] bg-[#4a5d23] text-white"
      >
        <div className="h-[5px] w-full bg-[#14274e]" />
        <div className="flex flex-col gap-6 p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#14274e] px-3 py-1 font-heading text-xs font-bold tracking-[0.12em] text-white uppercase ring-1 ring-white/20">
              <Trophy className="h-3.5 w-3.5 text-[#dce8ff]" />
              Compétition nationale {COMPETITION_SEASON_YEAR} ·{' '}
              {APP_CONFIG.APP_NAME}
            </span>
            <h1 className="mt-3 font-heading text-2xl font-bold text-white sm:text-3xl">
              Classement éco-responsable des camps par branche
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-white/90">
              Chaque camp obtient une{' '}
              <strong className="text-white">note sur 100</strong> directement
              calculée à partir de sa progression globale validée par le QG. Les
              camps sont classés séparément en{' '}
              <strong className="text-white underline decoration-white/60 underline-offset-4">
                BC (Branche Cadette)
              </strong>{' '}
              et{' '}
              <strong className="text-white underline decoration-white/60 underline-offset-4">
                BM (Branche Moyenne)
              </strong>
              .
            </p>
          </div>

          {/* Aperçu récompense écusson Routard 2026 */}
          <div className="flex items-center gap-4 rounded-2xl border border-white/20 bg-[#14274e]/75 p-4 backdrop-blur-xs">
            <RoutardBadge year={COMPETITION_SEASON_YEAR} size="md" />
            <div className="text-xs">
              <p className="font-heading text-xs font-bold text-[#dce8ff] uppercase">
                À la clé pour les gagnants
              </p>
              <p className="mt-1 font-heading text-sm font-bold text-white">
                Label Éco QG + Écusson Routard {COMPETITION_SEASON_YEAR}
              </p>
              <p className="mt-0.5 text-white/80">
                Compte camp labélisé Éco par le QG et écusson attribué à tous
                les animateurs du camp vainqueur.
              </p>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Carte position personnelle du camp connecté (pour CDC / Animateur) */}
      {myStanding && camp && (
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.05 }}
          className={`ei-card mb-8 overflow-hidden ${
            myStanding.entry.report.ecoLabeled
              ? 'border-emerald-300 bg-emerald-50/40'
              : ''
          }`}
        >
          <div
            className="h-[4px] w-full"
            style={{
              backgroundColor: myStanding.entry.report.ecoLabeled
                ? '#15803d'
                : '#14274e',
            }}
          />
          <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div className="flex items-center gap-4">
              {myStanding.entry.report.ecoLabeled ? (
                <RoutardBadge
                  year={
                    myStanding.entry.report.ecoLabelYear ??
                    COMPETITION_SEASON_YEAR
                  }
                  campCode={camp.code}
                  size="md"
                />
              ) : (
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#eef2e6] font-heading text-xl font-extrabold text-[#4a5d23]">
                  #{myStanding.rank}
                </div>
              )}

              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-heading text-xs font-bold tracking-wider text-[#1c3566] uppercase">
                    Votre position · {BRANCH_INFO[camp.branch].label}
                  </span>
                  {myStanding.entry.report.ecoLabeled && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 font-heading text-[11px] font-bold text-emerald-800">
                      <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                      Camp Labélisé Éco par le QG
                    </span>
                  )}
                </div>

                <h2 className="mt-1 font-heading text-lg font-bold text-[#4a5d23]">
                  Camp {camp.code} — {myStanding.rank}
                  {myStanding.rank === 1 ? 'er' : 'e'} sur {myStanding.total}{' '}
                  camps {camp.branch}
                </h2>
                <p className="mt-0.5 text-xs text-[#555c53]">
                  {myStanding.entry.report.ecoLabeled
                    ? `Félicitations ! Votre camp est labélisé Éco par le QG et toute l’équipe (${myStanding.entry.members.length} membre${myStanding.entry.members.length > 1 ? 's' : ''}) porte l’écusson Routard ${myStanding.entry.report.ecoLabelYear ?? COMPETITION_SEASON_YEAR}.`
                    : myStanding.rank === 1
                      ? 'Vous êtes actuellement en tête de votre branche ! Continuez à faire valider vos missions par le QG pour décrocher le Label Éco.'
                      : `Encore ${myStanding.gapToFirst} point${myStanding.gapToFirst > 1 ? 's' : ''} pour rejoindre la 1re place de votre branche.`}
                </p>
              </div>
            </div>

            <div className="flex items-baseline gap-1 rounded-2xl border border-[#dfe4da] bg-white px-5 py-3">
              <span className="font-heading text-3xl font-extrabold text-[#4a5d23] tabular-nums">
                {myStanding.entry.overallProgress}
              </span>
              <span className="font-heading text-sm font-bold text-[#555c53]">
                / 100
              </span>
            </div>
          </div>
        </motion.section>
      )}

      {/* Onglets de branche BC / BM */}
      <div
        role="tablist"
        aria-label="Classement par branche EEIF"
        className="mb-6 grid gap-3 sm:grid-cols-2"
      >
        {(['BC', 'BM'] as const).map((branch) => {
          const info = BRANCH_INFO[branch]
          const list = branch === 'BC' ? bcRanking : bmRanking
          const leader = list[0]
          const isActive = selectedBranch === branch

          return (
            <button
              key={branch}
              id={`tab-leaderboard-${branch.toLowerCase()}`}
              role="tab"
              aria-selected={isActive}
              type="button"
              onClick={() => setSelectedBranch(branch)}
              className={`relative overflow-hidden rounded-[14px] border p-5 text-left transition-all ${
                isActive
                  ? 'border-[#4a5d23] bg-white shadow-sm ring-2 ring-[#4a5d23]/15'
                  : 'border-[#dfe4da] bg-white/80 hover:border-[#4a5d23]/40 hover:bg-white'
              }`}
            >
              <div
                className="absolute inset-x-0 top-0 h-[4px]"
                style={{
                  backgroundColor: isActive ? '#14274e' : '#dfe4da',
                }}
              />
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="rounded-lg bg-[#eef2e6] px-2.5 py-0.5 font-heading text-xs font-extrabold text-[#4a5d23]">
                      {info.code}
                    </span>
                    <span className="font-heading text-base font-bold text-[#4a5d23]">
                      {info.label}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#555c53]">{info.ages}</p>
                </div>

                <div className="text-right">
                  <span className="font-heading text-xs font-bold text-[#1c1f2a]">
                    {list.length} camp{list.length > 1 ? 's' : ''}
                  </span>
                  {leader && (
                    <p className="mt-0.5 text-[11px] text-[#555c53]">
                      En tête :{' '}
                      <strong className="text-[#4a5d23]">
                        {leader.camp.code} ({leader.overallProgress}/100)
                      </strong>
                    </p>
                  )}
                </div>
              </div>
            </button>
          )
        })}
      </div>

      {/* Podium Top 3 de la branche sélectionnée */}
      {podium.length > 0 && (
        <section aria-label="Podium de la branche" className="mb-8">
          <div className="grid gap-4 md:grid-cols-3">
            {podium.map((entry, idx) => {
              const rank = idx + 1
              const style = getRankStyle(rank)
              const isMyCamp = camp?.id === entry.camp.id

              return (
                <motion.article
                  key={entry.camp.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: idx * 0.05 }}
                  className={`ei-card relative overflow-hidden ${
                    isMyCamp ? 'ring-2 ring-[#4a5d23]/30' : ''
                  }`}
                >
                  <div
                    className="h-[5px] w-full"
                    style={{ backgroundColor: style.bar }}
                  />
                  <div className="p-5">
                    <div className="flex items-start justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-heading text-xs font-extrabold ${style.badgeBg}`}
                      >
                        {rank === 1 ? (
                          <Crown className="h-3.5 w-3.5 text-[#14274e]" />
                        ) : (
                          <Medal className="h-3.5 w-3.5" />
                        )}
                        {style.label}
                      </span>

                      <div className="flex items-baseline gap-0.5">
                        <span className="font-heading text-2xl font-extrabold text-[#4a5d23] tabular-nums">
                          {entry.overallProgress}
                        </span>
                        <span className="font-heading text-xs font-bold text-[#555c53]">
                          / 100
                        </span>
                      </div>
                    </div>

                    <div className="mt-3 flex items-center gap-2">
                      <span className="inline-flex items-center gap-1 rounded-lg bg-[#4a5d23] px-2.5 py-0.5 font-heading text-sm font-extrabold text-white">
                        <Tent className="h-3.5 w-3.5 text-[#dce8ff]" />
                        {entry.camp.code}
                      </span>
                      {isMyCamp && (
                        <span className="rounded-full bg-[#eef2e6] px-2 py-0.5 font-heading text-[10px] font-bold text-[#4a5d23]">
                          Votre camp
                        </span>
                      )}
                    </div>

                    <p className="mt-1.5 text-xs font-medium text-[#555c53]">
                      {entry.camp.groupeLocal ?? 'Groupe Local EEIF'}
                    </p>

                    <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[#ecefe8]">
                      <div
                        className="h-full rounded-full transition-all duration-500"
                        style={{
                          width: `${entry.overallProgress}%`,
                          backgroundColor:
                            rank === 1 ? '#14274e' : '#4a5d23',
                        }}
                      />
                    </div>

                    {entry.report.ecoLabeled && (
                      <div className="mt-3.5 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-2.5">
                        <RoutardBadge
                          year={
                            entry.report.ecoLabelYear ?? COMPETITION_SEASON_YEAR
                          }
                          campCode={entry.camp.code}
                          size="sm"
                        />
                        <div className="min-w-0 text-[11px]">
                          <p className="font-heading font-bold text-emerald-900">
                            Labélisé Éco par le QG
                          </p>
                          <p className="text-emerald-800/90">
                            Écusson Routard{' '}
                            {entry.report.ecoLabelYear ??
                              COMPETITION_SEASON_YEAR}{' '}
                            remis aux {entry.members.length} animateurs
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </motion.article>
              )
            })}
          </div>
        </section>
      )}

      {/* Tableau complet du classement de la branche */}
      <section aria-labelledby="branch-ranking-heading">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <h2
            id="branch-ranking-heading"
            className="ei-section-title text-lg sm:text-xl"
          >
            Classement complet · {BRANCH_INFO[selectedBranch].code} (
            {BRANCH_INFO[selectedBranch].label})
          </h2>
          <p className="text-xs text-[#555c53]">
            Note sur 100 basée sur la progression validée par le QG
          </p>
        </div>

        <div className="ei-card overflow-hidden">
          {activeRanking.length === 0 ? (
            <div className="p-8 text-center text-sm text-[#555c53]">
              Aucun camp inscrit dans cette branche pour le moment.
            </div>
          ) : (
            <div className="divide-y divide-[#dfe4da]">
              {activeRanking.map((entry, index) => {
                const rank = index + 1
                const style = getRankStyle(rank)
                const isMyCamp = camp?.id === entry.camp.id
                const isLabeled = Boolean(entry.report.ecoLabeled)

                return (
                  <div
                    key={entry.camp.id}
                    id={`leaderboard-row-${entry.camp.id}`}
                    className={`flex flex-col gap-4 p-5 transition-colors sm:flex-row sm:items-center sm:justify-between ${
                      isMyCamp ? 'bg-[#eef2e6]/35' : 'hover:bg-[#f6f8f4]/60'
                    }`}
                  >
                    <div className="flex items-start gap-3.5">
                      <span
                        className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border font-heading text-xs font-extrabold ${style.badgeBg}`}
                      >
                        #{rank}
                      </span>

                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-heading text-base font-bold text-[#4a5d23]">
                            Camp {entry.camp.code}
                          </span>
                          {isMyCamp && (
                            <span className="rounded-full bg-[#4a5d23] px-2 py-0.5 font-heading text-[10px] font-bold text-white">
                              Votre camp
                            </span>
                          )}
                          {isLabeled && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 font-heading text-[10px] font-bold text-emerald-800">
                              <Leaf className="h-3 w-3 text-emerald-600" />
                              Labélisé Éco · QG
                            </span>
                          )}
                          {isLabeled && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-[#eaf0f9] px-2.5 py-0.5 font-heading text-[10px] font-bold text-[#14274e]">
                              <Award className="h-3 w-3 text-[#14274e]" />
                              Routard{' '}
                              {entry.report.ecoLabelYear ??
                                COMPETITION_SEASON_YEAR}
                            </span>
                          )}
                          {entry.report.status === 'VALIDE' ? (
                            <span className="inline-flex items-center gap-1 rounded-full bg-[#ecefe8] px-2 py-0.5 font-heading text-[10px] font-semibold text-[#555c53]">
                              <CheckCircle2 className="h-3 w-3 text-emerald-600" />
                              Dossier validé
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 rounded-full bg-[#ecefe8] px-2 py-0.5 font-heading text-[10px] font-semibold text-[#555c53]">
                              <Clock className="h-3 w-3 text-[#14274e]" />
                              En cours ({entry.resolvedMissions.length}/10)
                            </span>
                          )}
                        </div>

                        <p className="mt-1 text-xs text-[#555c53]">
                          {entry.camp.groupeLocal
                            ? `${entry.camp.groupeLocal} · `
                            : ''}
                          <span className="inline-flex items-center gap-1">
                            <Users className="inline h-3 w-3" />
                            {entry.members
                              .map((m) => `${m.prenom} ${m.nom}`)
                              .join(', ') || 'Équipe en cours'}
                          </span>
                        </p>
                      </div>
                    </div>

                    {/* Note sur 100 + action Label Éco côté QG */}
                    <div className="flex flex-wrap items-center gap-4 sm:justify-end">
                      <div className="w-36 sm:w-44">
                        <div className="flex items-baseline justify-between">
                          <span className="text-[11px] font-semibold text-[#555c53]">
                            Note globale
                          </span>
                          <span className="font-heading text-base font-extrabold text-[#4a5d23] tabular-nums">
                            {entry.overallProgress}
                            <span className="text-xs font-semibold text-[#555c53]">
                              {' '}
                              / 100
                            </span>
                          </span>
                        </div>
                        <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[#ecefe8]">
                          <div
                            className="h-full rounded-full transition-all duration-500"
                            style={{
                              width: `${entry.overallProgress}%`,
                              backgroundColor: isLabeled
                                ? '#15803d'
                                : rank === 1
                                  ? '#14274e'
                                  : '#4a5d23',
                            }}
                          />
                        </div>
                      </div>

                      {isQg && (
                        <button
                          type="button"
                          id={`btn-leaderboard-label-${entry.camp.id}`}
                          onClick={() => toggleCampEcoLabel(entry.camp.id)}
                          className={`ei-btn px-3 py-1.5 text-xs ${
                            isLabeled ? 'ei-btn--secondaire' : 'ei-btn--accent'
                          }`}
                        >
                          <Sparkles className="h-3.5 w-3.5" />
                          {isLabeled
                            ? 'Retirer Label Éco'
                            : 'Labéliser Éco QG'}
                        </button>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
