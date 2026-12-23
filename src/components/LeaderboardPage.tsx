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
      bar: '#e8a33d',
      badgeBg: 'bg-[#e8a33d] border-[#e8a33d] text-[#14274e]',
      label: '1er',
    }
  }
  if (rank === 2) {
    return {
      bar: '#14274e',
      badgeBg: 'bg-[#14274e] border-[#14274e] text-white',
      label: '2e',
    }
  }
  if (rank === 3) {
    return {
      bar: '#56705b',
      badgeBg: 'bg-[#edf3ec] border-[#a9c0a6] text-[#56705b]',
      label: '3e',
    }
  }
  return {
    bar: '#a9c0a6',
    badgeBg: 'bg-[#f5f6f9] border-[#e3e7ee] text-[#566376]',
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

  const isQg = user?.role_scout === 'QG_ADMIN'

  // Le QG peut basculer entre BC et BM ; chaque camp ne voit strictement que sa propre branche.
  const [qgSelectedBranch, setQgSelectedBranch] = useState<CampBranch>('BC')
  const activeBranch: CampBranch = isQg
    ? qgSelectedBranch
    : (camp?.branch ?? 'BC')

  const bcRanking = useMemo(
    () => sortBranchLeaderboard(allCampReports, 'BC'),
    [allCampReports],
  )
  const bmRanking = useMemo(
    () => sortBranchLeaderboard(allCampReports, 'BM'),
    [allCampReports],
  )

  const activeRanking: CampWithReport[] =
    activeBranch === 'BC' ? bcRanking : bmRanking
  const activeBranchInfo = BRANCH_INFO[activeBranch]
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
          className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 font-heading text-xs font-semibold text-[#14274e] ring-1 ring-[#e3e7ee] transition-all hover:bg-[#edf3ec]/60 hover:ring-[#a9c0a6]"
        >
          <ArrowLeft className="h-4 w-4 text-[#56705b]" />
          {isQg
            ? 'Retour au tableau de bord QG'
            : `Retour au camp ${camp?.code ?? ''}`}
        </button>
      </div>

      {/* Grand écrin héro arrondi Bleu nuit · Compétition Inter-Camps */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="relative mb-8 overflow-hidden rounded-[32px] bg-[#14274e] p-6 text-white shadow-[0_22px_55px_-22px_rgba(20,39,78,0.55)] sm:p-9"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 -left-20 h-64 w-64 rounded-full bg-[#56705b]/35 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -bottom-20 h-72 w-72 rounded-full bg-[#e8a33d]/20 blur-3xl"
        />

        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1.5 font-heading text-xs font-bold tracking-[0.12em] text-[#e8a33d] uppercase ring-1 ring-white/15">
              <Trophy className="h-3.5 w-3.5" />
              Compétition {COMPETITION_SEASON_YEAR} ·{' '}
              {isQg
                ? APP_CONFIG.APP_NAME
                : `${activeBranchInfo.code} — ${activeBranchInfo.label}`}
            </span>
            <h1 className="mt-3.5 font-heading text-2xl font-bold text-white sm:text-3xl">
              {isQg
                ? 'Classement éco-responsable des camps par branche'
                : `Classement éco-responsable · ${activeBranchInfo.label} (${activeBranchInfo.code})`}
            </h1>
            <p className="mt-2.5 text-sm leading-relaxed text-white/85">
              {isQg ? (
                <>
                  Chaque camp obtient une{' '}
                  <strong className="text-white">note sur 100</strong> calculée
                  à partir de sa progression globale validée par le QG. Chaque
                  branche (
                  <strong className="text-[#a9c0a6]">BC</strong> et{' '}
                  <strong className="text-[#a9c0a6]">BM</strong>) ne consulte
                  que son propre classement :{' '}
                  <strong className="text-[#e8a33d]">
                    les 2 premiers des branches (1er BC et 1er BM)
                  </strong>{' '}
                  reçoivent le Label Éco QG.
                </>
              ) : (
                <>
                  Chaque camp de la{' '}
                  <strong className="text-[#a9c0a6]">
                    {activeBranchInfo.label} ({activeBranchInfo.code})
                  </strong>{' '}
                  obtient une{' '}
                  <strong className="text-white">note sur 100</strong> basée sur
                  sa progression globale validée par le QG. Le{' '}
                  <strong className="text-[#e8a33d]">
                    1er camp de votre branche
                  </strong>{' '}
                  remporte le Label Éco QG (1 gagnant par branche).
                </>
              )}
            </p>
          </div>

          {/* Aperçu récompense écusson Routard 2026 */}
          <div className="flex items-center gap-4 rounded-[24px] border border-white/15 bg-white/8 p-4 backdrop-blur-xs sm:p-5">
            <RoutardBadge year={COMPETITION_SEASON_YEAR} size="md" />
            <div className="text-xs">
              <p className="font-heading text-[11px] font-bold tracking-wide text-[#e8a33d] uppercase">
                {isQg
                  ? '1er de BC + 1er de BM'
                  : `À la clé · 1er ${activeBranchInfo.code}`}
              </p>
              <p className="mt-1 font-heading text-sm font-bold text-white">
                Label Éco QG + Écusson Routard {COMPETITION_SEASON_YEAR}
              </p>
              <p className="mt-0.5 text-white/80">
                {isQg
                  ? 'Les 2 camps vainqueurs de branche (BC et BM) sont labélisés Éco et leurs animateurs reçoivent l’écusson.'
                  : `Le camp 1er en ${activeBranchInfo.code} est labélisé Éco par le QG et tous ses animateurs reçoivent l’écusson.`}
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
          className={`ei-card mb-8 p-5 sm:p-6 ${
            myStanding.entry.report.ecoLabeled
              ? 'border-[#a9c0a6] bg-[#edf3ec]/60'
              : ''
          }`}
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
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
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#14274e] font-heading text-xl font-extrabold text-[#e8a33d]">
                  #{myStanding.rank}
                </div>
              )}

              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-heading text-xs font-bold tracking-wider text-[#56705b] uppercase">
                    Votre position · {BRANCH_INFO[camp.branch].label}
                  </span>
                  {myStanding.entry.report.ecoLabeled && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#56705b] px-3 py-0.5 font-heading text-[11px] font-bold text-white">
                      <ShieldCheck className="h-3.5 w-3.5 text-[#a9c0a6]" />
                      Camp Labélisé Éco par le QG
                    </span>
                  )}
                </div>

                <h2 className="mt-1 font-heading text-lg font-bold text-[#14274e]">
                  Camp {camp.code} — {myStanding.rank}
                  {myStanding.rank === 1 ? 'er' : 'e'} sur {myStanding.total}{' '}
                  camps {camp.branch}
                </h2>
                <p className="mt-0.5 text-xs text-[#566376]">
                  {myStanding.entry.report.ecoLabeled
                    ? `Félicitations ! Votre camp est labélisé Éco par le QG et toute l’équipe (${myStanding.entry.members.length} membre${myStanding.entry.members.length > 1 ? 's' : ''}) porte l’écusson Routard ${myStanding.entry.report.ecoLabelYear ?? COMPETITION_SEASON_YEAR}.`
                    : myStanding.rank === 1
                      ? 'Vous êtes actuellement 1er de votre branche ! Continuez à faire valider vos missions par le QG pour décrocher le Label Éco.'
                      : `Encore ${myStanding.gapToFirst} point${myStanding.gapToFirst > 1 ? 's' : ''} pour rejoindre la 1re place de votre branche.`}
                </p>
              </div>
            </div>

            <div className="flex items-baseline gap-1 rounded-2xl border border-[#e3e7ee] bg-white px-5 py-3 shadow-xs">
              <span className="font-heading text-3xl font-extrabold text-[#14274e] tabular-nums">
                {myStanding.entry.overallProgress}
              </span>
              <span className="font-heading text-sm font-bold text-[#566376]">
                / 100
              </span>
            </div>
          </div>
        </motion.section>
      )}

      {/* Sélecteur de branche BC / BM : visible UNIQUEMENT pour le QG */}
      {isQg && (
        <div
          role="tablist"
          aria-label="Classement par branche EEIF"
          className="mb-7 grid gap-4 sm:grid-cols-2"
        >
          {(['BC', 'BM'] as const).map((branch) => {
            const info = BRANCH_INFO[branch]
            const list = branch === 'BC' ? bcRanking : bmRanking
            const leader = list[0]
            const labeledCamp = list.find((item) => item.report.ecoLabeled)
            const isActive = activeBranch === branch

            return (
              <button
                key={branch}
                id={`tab-leaderboard-${branch.toLowerCase()}`}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => setQgSelectedBranch(branch)}
                className={`rounded-[26px] border p-5 text-left transition-all ${
                  isActive
                    ? 'border-[#14274e] bg-white shadow-[0_14px_34px_-16px_rgba(20,39,78,0.22)] ring-2 ring-[#14274e]/10'
                    : 'border-[#e3e7ee] bg-white/80 hover:border-[#a9c0a6] hover:bg-white'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span
                        className={`rounded-full px-3 py-0.5 font-heading text-xs font-extrabold ${
                          isActive
                            ? 'bg-[#14274e] text-[#e8a33d]'
                            : 'bg-[#edf3ec] text-[#56705b]'
                        }`}
                      >
                        {info.code}
                      </span>
                      <span className="font-heading text-base font-bold text-[#14274e]">
                        {info.label}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#566376]">{info.ages}</p>
                    {labeledCamp && (
                      <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-[#edf3ec] px-2.5 py-0.5 font-heading text-[10px] font-bold text-[#56705b]">
                        <Leaf className="h-3 w-3" />
                        Labélisé Éco : {labeledCamp.camp.code}
                      </span>
                    )}
                  </div>

                  <div className="text-right">
                    <span className="font-heading text-xs font-bold text-[#14274e]">
                      {list.length} camp{list.length > 1 ? 's' : ''}
                    </span>
                    {leader && (
                      <p className="mt-0.5 text-[11px] text-[#566376]">
                        1er :{' '}
                        <strong className="text-[#56705b]">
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
      )}

      {/* Podium Top 3 de la branche affichée */}
      {podium.length > 0 && (
        <section aria-label="Podium de la branche" className="mb-9">
          <div className="grid gap-5 md:grid-cols-3">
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
                  className={`ei-card relative p-6 ${
                    rank === 1
                      ? 'border-[#e8a33d]/60 ring-2 ring-[#e8a33d]/20'
                      : isMyCamp
                        ? 'ring-2 ring-[#56705b]/30'
                        : ''
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 font-heading text-xs font-extrabold ${style.badgeBg}`}
                    >
                      {rank === 1 ? (
                        <Crown className="h-3.5 w-3.5" />
                      ) : (
                        <Medal className="h-3.5 w-3.5" />
                      )}
                      {style.label}
                    </span>

                    <div className="flex items-baseline gap-0.5">
                      <span className="font-heading text-2xl font-extrabold text-[#14274e] tabular-nums">
                        {entry.overallProgress}
                      </span>
                      <span className="font-heading text-xs font-bold text-[#566376]">
                        / 100
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#14274e] px-3 py-1 font-heading text-xs font-extrabold text-white">
                      <Tent className="h-3.5 w-3.5 text-[#e8a33d]" />
                      {entry.camp.code}
                    </span>
                    {isMyCamp && (
                      <span className="rounded-full bg-[#edf3ec] px-2.5 py-0.5 font-heading text-[10px] font-bold text-[#56705b]">
                        Votre camp
                      </span>
                    )}
                  </div>

                  <p className="mt-2 text-xs font-medium text-[#566376]">
                    {entry.camp.groupeLocal ?? 'Groupe Local EEIF'}
                  </p>

                  <div className="mt-3.5 h-2.5 w-full overflow-hidden rounded-full bg-[#f5f6f9] ring-1 ring-[#e3e7ee]">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${entry.overallProgress}%`,
                        backgroundColor: style.bar,
                      }}
                    />
                  </div>

                  {entry.report.ecoLabeled && (
                    <div className="mt-4 flex items-center gap-2.5 rounded-2xl border border-[#a9c0a6]/65 bg-[#edf3ec] p-3">
                      <RoutardBadge
                        year={
                          entry.report.ecoLabelYear ?? COMPETITION_SEASON_YEAR
                        }
                        campCode={entry.camp.code}
                        size="sm"
                      />
                      <div className="min-w-0 text-[11px]">
                        <p className="font-heading font-bold text-[#14274e]">
                          Labélisé Éco par le QG
                        </p>
                        <p className="text-[#56705b]">
                          Écusson Routard{' '}
                          {entry.report.ecoLabelYear ?? COMPETITION_SEASON_YEAR}{' '}
                          remis aux {entry.members.length} animateurs
                        </p>
                      </div>
                    </div>
                  )}
                </motion.article>
              )
            })}
          </div>
        </section>
      )}

      {/* Tableau complet du classement de la branche */}
      <section aria-labelledby="branch-ranking-heading">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <h2
            id="branch-ranking-heading"
            className="ei-section-title text-lg sm:text-xl"
          >
            Classement complet · {activeBranchInfo.code} (
            {activeBranchInfo.label})
          </h2>
          <p className="text-xs text-[#566376]">
            Note sur 100 basée sur la progression validée par le QG · 1er de
            branche labélisé Éco
          </p>
        </div>

        <div className="ei-card overflow-hidden">
          {activeRanking.length === 0 ? (
            <div className="p-8 text-center text-sm text-[#566376]">
              Aucun camp inscrit dans cette branche pour le moment.
            </div>
          ) : (
            <div className="divide-y divide-[#e3e7ee]">
              {activeRanking.map((entry, index) => {
                const rank = index + 1
                const style = getRankStyle(rank)
                const isMyCamp = camp?.id === entry.camp.id
                const isLabeled = Boolean(entry.report.ecoLabeled)

                return (
                  <div
                    key={entry.camp.id}
                    id={`leaderboard-row-${entry.camp.id}`}
                    className={`flex flex-col gap-4 p-5 transition-colors sm:flex-row sm:items-center sm:justify-between sm:px-6 ${
                      isMyCamp ? 'bg-[#edf3ec]/45' : 'hover:bg-[#f5f6f9]/70'
                    }`}
                  >
                    <div className="flex items-start gap-3.5">
                      <span
                        className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border font-heading text-xs font-extrabold ${style.badgeBg}`}
                      >
                        #{rank}
                      </span>

                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-heading text-base font-bold text-[#14274e]">
                            Camp {entry.camp.code}
                          </span>
                          {isMyCamp && (
                            <span className="rounded-full bg-[#14274e] px-2.5 py-0.5 font-heading text-[10px] font-bold text-white">
                              Votre camp
                            </span>
                          )}
                          {isLabeled && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-[#56705b] px-2.5 py-0.5 font-heading text-[10px] font-bold text-white">
                              <Leaf className="h-3 w-3 text-[#a9c0a6]" />
                              Labélisé Éco · QG
                            </span>
                          )}
                          {isLabeled && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-[#fdf4e4] px-2.5 py-0.5 font-heading text-[10px] font-bold text-[#14274e]">
                              <Award className="h-3 w-3 text-[#e8a33d]" />
                              Routard{' '}
                              {entry.report.ecoLabelYear ??
                                COMPETITION_SEASON_YEAR}
                            </span>
                          )}
                          {entry.report.status === 'VALIDE' ? (
                            <span className="inline-flex items-center gap-1 rounded-full bg-[#f5f6f9] px-2.5 py-0.5 font-heading text-[10px] font-semibold text-[#566376]">
                              <CheckCircle2 className="h-3 w-3 text-[#56705b]" />
                              Dossier validé
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 rounded-full bg-[#f5f6f9] px-2.5 py-0.5 font-heading text-[10px] font-semibold text-[#566376]">
                              <Clock className="h-3 w-3 text-[#e8a33d]" />
                              En cours ({entry.resolvedMissions.length}/10)
                            </span>
                          )}
                        </div>

                        <p className="mt-1 text-xs text-[#566376]">
                          {entry.camp.groupeLocal
                            ? `${entry.camp.groupeLocal} · `
                            : ''}
                          <span className="inline-flex items-center gap-1">
                            <Users className="inline h-3 w-3 text-[#56705b]" />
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
                          <span className="text-[11px] font-semibold text-[#566376]">
                            Note globale
                          </span>
                          <span className="font-heading text-base font-extrabold text-[#14274e] tabular-nums">
                            {entry.overallProgress}
                            <span className="text-xs font-semibold text-[#566376]">
                              {' '}
                              / 100
                            </span>
                          </span>
                        </div>
                        <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-[#f5f6f9] ring-1 ring-[#e3e7ee]">
                          <div
                            className="h-full rounded-full transition-all duration-500"
                            style={{
                              width: `${entry.overallProgress}%`,
                              backgroundColor: isLabeled
                                ? '#56705b'
                                : rank === 1
                                  ? '#e8a33d'
                                  : '#14274e',
                            }}
                          />
                        </div>
                      </div>

                      {isQg && (
                        <button
                          type="button"
                          id={`btn-leaderboard-label-${entry.camp.id}`}
                          onClick={() => toggleCampEcoLabel(entry.camp.id)}
                          className={`ei-btn px-3.5 py-2 text-xs ${
                            isLabeled ? 'ei-btn--secondaire' : 'ei-btn--accent'
                          }`}
                        >
                          <Sparkles className="h-3.5 w-3.5" />
                          {isLabeled
                            ? 'Retirer Label Éco'
                            : `Labéliser Éco (${activeBranchInfo.code})`}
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
