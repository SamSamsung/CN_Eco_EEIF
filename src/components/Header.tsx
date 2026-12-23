import {
  Award,
  BookOpen,
  ClipboardCheck,
  Home,
  LogOut,
  ShieldCheck,
  Tent,
  Trophy,
} from 'lucide-react'
import { isCampTeamRole, useApp } from '../context/appContextDef'
import { EeifBrandMark } from './EeifBrandMark'

export function Header() {
  const {
    user,
    camp,
    report,
    activeCdcView,
    showLeaderboard,
    returnToHub,
    goToAfterCamp,
    openLeaderboard,
    closeLeaderboard,
    setSupportGuideOpen,
    logout,
  } = useApp()

  const isCampTeam = Boolean(isCampTeamRole(user?.role_scout) && camp)
  const isQg = user?.role_scout === 'QG_ADMIN'
  const isValidated = report?.status === 'VALIDE'
  const isEcoLabeled = Boolean(report?.ecoLabeled)

  const roleShortLabel =
    user?.role_scout === 'CDC'
      ? 'CDC'
      : user?.role_scout === 'ANIMATEUR'
        ? 'Anim'
        : user?.role_scout === 'QG_ADMIN'
          ? 'QG'
          : 'Autre'

  return (
    <header className="sticky top-0 z-40 w-full bg-[#002798] text-white shadow-xs">
      <div className="mx-auto flex min-h-[72px] max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <button
          type="button"
          onClick={() => {
            if (isCampTeam) {
              if (isValidated) {
                goToAfterCamp()
              } else {
                returnToHub()
              }
            } else if (isQg) {
              closeLeaderboard()
            }
          }}
          className="rounded-lg text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7f00] focus-visible:ring-offset-2 focus-visible:ring-offset-[#002798]"
          aria-label="Retour à l'accueil CN Eco"
        >
          <EeifBrandMark />
        </button>

        {/* Navigation centrale desktop */}
        {isCampTeam && (
          <nav
            aria-label="Navigation principale"
            className="hidden items-center gap-1 md:flex"
          >
            {!isValidated ? (
              <button
                type="button"
                onClick={returnToHub}
                className={`relative flex items-center gap-2 px-3.5 py-2 font-heading text-sm font-semibold transition-colors ${
                  !showLeaderboard && activeCdcView === 'hub'
                    ? 'text-white'
                    : 'text-white/80 hover:text-white'
                }`}
              >
                <Home className="h-4 w-4" />
                Avant le camp
                {!showLeaderboard && activeCdcView === 'hub' && (
                  <span className="absolute right-3 bottom-0 left-3 h-[3px] rounded-full bg-[#ff7f00]" />
                )}
              </button>
            ) : (
              <button
                type="button"
                onClick={goToAfterCamp}
                className={`relative flex items-center gap-2 px-3.5 py-2 font-heading text-sm font-semibold transition-colors ${
                  !showLeaderboard
                    ? 'text-white'
                    : 'text-white/80 hover:text-white'
                }`}
              >
                <ClipboardCheck className="h-4 w-4 text-[#ff7f00]" />
                Après le camp
                {!showLeaderboard && (
                  <span className="absolute right-3 bottom-0 left-3 h-[3px] rounded-full bg-[#ff7f00]" />
                )}
              </button>
            )}

            <button
              type="button"
              id="nav-btn-leaderboard"
              onClick={openLeaderboard}
              className={`relative flex items-center gap-2 px-3.5 py-2 font-heading text-sm font-semibold transition-colors ${
                showLeaderboard
                  ? 'text-white'
                  : 'text-white/85 hover:text-white'
              }`}
            >
              <Trophy className="h-4 w-4 text-[#ff7f00]" />
              Classement
              {showLeaderboard && (
                <span className="absolute right-3 bottom-0 left-3 h-[3px] rounded-full bg-[#ff7f00]" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setSupportGuideOpen(true)}
              className="flex items-center gap-2 px-3.5 py-2 font-heading text-sm font-semibold text-white/85 transition-colors hover:text-white"
            >
              <BookOpen className="h-4 w-4" />
              Fiche bons de commande
            </button>
          </nav>
        )}

        {isQg && (
          <nav
            aria-label="Navigation QG"
            className="hidden items-center gap-1 md:flex"
          >
            <button
              type="button"
              onClick={closeLeaderboard}
              className={`relative flex items-center gap-2 px-3.5 py-2 font-heading text-sm font-semibold transition-colors ${
                !showLeaderboard
                  ? 'text-white'
                  : 'text-white/80 hover:text-white'
              }`}
            >
              <ShieldCheck className="h-4 w-4 text-[#ff7f00]" />
              Dashboard QG
              {!showLeaderboard && (
                <span className="absolute right-3 bottom-0 left-3 h-[3px] rounded-full bg-[#ff7f00]" />
              )}
            </button>
            <button
              type="button"
              id="nav-btn-leaderboard"
              onClick={openLeaderboard}
              className={`relative flex items-center gap-2 px-3.5 py-2 font-heading text-sm font-semibold transition-colors ${
                showLeaderboard
                  ? 'text-white'
                  : 'text-white/80 hover:text-white'
              }`}
            >
              <Trophy className="h-4 w-4 text-[#ff7f00]" />
              Classement BC / BM
              {showLeaderboard && (
                <span className="absolute right-3 bottom-0 left-3 h-[3px] rounded-full bg-[#ff7f00]" />
              )}
            </button>
          </nav>
        )}

        {/* Groupe pilule signature eeif.org + badge Camp BC/BM + Label Éco */}
        <div className="flex items-center gap-2">
          {user ? (
            <div className="flex items-center rounded-full border border-white/35 bg-white/5 p-1">
              {camp && (
                <span
                  id="header-camp-badge"
                  className="ml-1 inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 font-heading text-[11px] font-extrabold text-[#002798]"
                >
                  <Tent className="h-3 w-3 text-[#ff7f00]" />
                  {camp.code}
                  {isEcoLabeled && (
                    <span
                      title="Camp Labélisé Éco par le QG · Écusson Routard 2026"
                      className="inline-flex items-center gap-0.5 rounded-full bg-emerald-600 px-1.5 py-0.5 text-[9px] font-bold text-white"
                    >
                      <Award className="h-2.5 w-2.5" />
                      ÉCO
                    </span>
                  )}
                </span>
              )}
              <div className="hidden items-center gap-2 px-3 sm:flex">
                <span className="text-xs font-semibold text-white">
                  {user.prenom} {user.nom}
                </span>
                <span className="rounded-full bg-white/15 px-2 py-0.5 font-heading text-[10px] font-bold tracking-wide text-white uppercase">
                  {roleShortLabel}
                </span>
              </div>
              <button
                type="button"
                id="btn-logout"
                onClick={logout}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#ff7f00] px-3.5 py-1.5 font-heading text-xs font-bold text-[#1c1f2a] transition-colors hover:bg-[#e67200]"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span className="hidden xs:inline sm:inline">Déconnexion</span>
              </button>
            </div>
          ) : (
            <a
              href="https://eeif.org"
              target="_blank"
              rel="noreferrer"
              className="hidden items-center gap-1.5 rounded-full border border-white/40 px-4 py-1.5 font-heading text-xs font-semibold text-white transition-colors hover:bg-white/12 sm:inline-flex"
            >
              eeif.org
            </a>
          )}
        </div>
      </div>

      {/* Barre de navigation mobile compacte */}
      {(isCampTeam || isQg) && (
        <div className="flex items-center justify-around border-t border-white/15 bg-[#001a6b] px-2 py-1.5 text-xs md:hidden">
          {isCampTeam ? (
            <>
              <button
                type="button"
                onClick={isValidated ? goToAfterCamp : returnToHub}
                className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 font-heading font-semibold ${
                  !showLeaderboard ? 'bg-white/15 text-white' : 'text-white/80'
                }`}
              >
                {isValidated ? (
                  <ClipboardCheck className="h-3.5 w-3.5 text-[#ff7f00]" />
                ) : (
                  <Home className="h-3.5 w-3.5 text-[#ff7f00]" />
                )}
                <span>Mon camp</span>
              </button>
              <button
                type="button"
                onClick={openLeaderboard}
                className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 font-heading font-semibold ${
                  showLeaderboard ? 'bg-white/15 text-white' : 'text-white/80'
                }`}
              >
                <Trophy className="h-3.5 w-3.5 text-[#ff7f00]" />
                <span>Classement</span>
              </button>
              <button
                type="button"
                onClick={() => setSupportGuideOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 font-heading font-semibold text-white/80"
              >
                <BookOpen className="h-3.5 w-3.5" />
                <span>Guide</span>
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={closeLeaderboard}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1 font-heading font-semibold ${
                  !showLeaderboard ? 'bg-white/15 text-white' : 'text-white/80'
                }`}
              >
                <ShieldCheck className="h-3.5 w-3.5 text-[#ff7f00]" />
                <span>Dashboard QG</span>
              </button>
              <button
                type="button"
                onClick={openLeaderboard}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1 font-heading font-semibold ${
                  showLeaderboard ? 'bg-white/15 text-white' : 'text-white/80'
                }`}
              >
                <Trophy className="h-3.5 w-3.5 text-[#ff7f00]" />
                <span>Classement</span>
              </button>
            </>
          )}
        </div>
      )}
    </header>
  )
}
