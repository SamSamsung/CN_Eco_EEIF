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
    <header className="sticky top-0 z-40 w-full bg-[#14274e] text-white shadow-[0_10px_30px_-14px_rgba(20,39,78,0.5)]">
      <div className="mx-auto flex min-h-[74px] max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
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
          className="rounded-2xl p-1 text-left transition-opacity hover:opacity-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e8a33d] focus-visible:ring-offset-2 focus-visible:ring-offset-[#14274e]"
          aria-label="Retour à l'accueil CN Eco"
        >
          <EeifBrandMark />
        </button>

        {/* Navigation centrale desktop en pilules arrondies */}
        {isCampTeam && (
          <nav
            aria-label="Navigation principale"
            className="hidden items-center gap-1.5 rounded-full bg-white/6 p-1 ring-1 ring-white/10 md:flex"
          >
            {!isValidated ? (
              <button
                type="button"
                onClick={returnToHub}
                className={`flex items-center gap-2 rounded-full px-4 py-2 font-heading text-xs font-semibold transition-all ${
                  !showLeaderboard && activeCdcView === 'hub'
                    ? 'bg-white text-[#14274e] shadow-xs'
                    : 'text-white/85 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Home
                  className={`h-3.5 w-3.5 ${
                    !showLeaderboard && activeCdcView === 'hub'
                      ? 'text-[#56705b]'
                      : 'text-[#a9c0a6]'
                  }`}
                />
                Avant le camp
              </button>
            ) : (
              <button
                type="button"
                onClick={goToAfterCamp}
                className={`flex items-center gap-2 rounded-full px-4 py-2 font-heading text-xs font-semibold transition-all ${
                  !showLeaderboard
                    ? 'bg-white text-[#14274e] shadow-xs'
                    : 'text-white/85 hover:bg-white/10 hover:text-white'
                }`}
              >
                <ClipboardCheck
                  className={`h-3.5 w-3.5 ${
                    !showLeaderboard ? 'text-[#56705b]' : 'text-[#a9c0a6]'
                  }`}
                />
                Après le camp
              </button>
            )}

            <button
              type="button"
              id="nav-btn-leaderboard"
              onClick={openLeaderboard}
              className={`flex items-center gap-2 rounded-full px-4 py-2 font-heading text-xs font-semibold transition-all ${
                showLeaderboard
                  ? 'bg-white text-[#14274e] shadow-xs'
                  : 'text-white/85 hover:bg-white/10 hover:text-white'
              }`}
            >
              <Trophy
                className={`h-3.5 w-3.5 ${
                  showLeaderboard ? 'text-[#e8a33d]' : 'text-[#e8a33d]'
                }`}
              />
              Classement {camp?.branch}
            </button>

            <button
              type="button"
              onClick={() => setSupportGuideOpen(true)}
              className="flex items-center gap-2 rounded-full px-4 py-2 font-heading text-xs font-semibold text-white/85 transition-all hover:bg-white/10 hover:text-white"
            >
              <BookOpen className="h-3.5 w-3.5 text-[#a9c0a6]" />
              Fiche guide
            </button>
          </nav>
        )}

        {isQg && (
          <nav
            aria-label="Navigation QG"
            className="hidden items-center gap-1.5 rounded-full bg-white/6 p-1 ring-1 ring-white/10 md:flex"
          >
            <button
              type="button"
              onClick={closeLeaderboard}
              className={`flex items-center gap-2 rounded-full px-4 py-2 font-heading text-xs font-semibold transition-all ${
                !showLeaderboard
                  ? 'bg-white text-[#14274e] shadow-xs'
                  : 'text-white/85 hover:bg-white/10 hover:text-white'
              }`}
            >
              <ShieldCheck
                className={`h-3.5 w-3.5 ${
                  !showLeaderboard ? 'text-[#56705b]' : 'text-[#a9c0a6]'
                }`}
              />
              Dashboard QG
            </button>
            <button
              type="button"
              id="nav-btn-leaderboard"
              onClick={openLeaderboard}
              className={`flex items-center gap-2 rounded-full px-4 py-2 font-heading text-xs font-semibold transition-all ${
                showLeaderboard
                  ? 'bg-white text-[#14274e] shadow-xs'
                  : 'text-white/85 hover:bg-white/10 hover:text-white'
              }`}
            >
              <Trophy className="h-3.5 w-3.5 text-[#e8a33d]" />
              Classement BC / BM
            </button>
          </nav>
        )}

        {/* Groupe pilule profil + badge Camp BC/BM + Label Éco */}
        <div className="flex items-center gap-2">
          {user ? (
            <div className="flex items-center rounded-full border border-white/15 bg-white/8 p-1">
              {camp && (
                <span
                  id="header-camp-badge"
                  className="ml-0.5 inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 font-heading text-[11px] font-extrabold text-[#14274e]"
                >
                  <Tent className="h-3.5 w-3.5 text-[#56705b]" />
                  {camp.code}
                  {isEcoLabeled && (
                    <span
                      title="Camp Labélisé Éco par le QG · Écusson Routard 2026"
                      className="inline-flex items-center gap-0.5 rounded-full bg-[#e8a33d] px-1.5 py-0.5 text-[9px] font-extrabold text-[#14274e]"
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
                <span className="rounded-full bg-[#56705b]/60 px-2 py-0.5 font-heading text-[10px] font-bold tracking-wide text-[#edf3ec] uppercase">
                  {roleShortLabel}
                </span>
              </div>
              <button
                type="button"
                id="btn-logout"
                onClick={logout}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#e8a33d] px-3.5 py-1.5 font-heading text-xs font-bold text-[#14274e] transition-colors hover:bg-[#d69029]"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Déconnexion</span>
              </button>
            </div>
          ) : (
            <a
              href="https://eeif.org"
              target="_blank"
              rel="noreferrer"
              className="hidden items-center gap-1.5 rounded-full border border-white/25 bg-white/8 px-4 py-1.5 font-heading text-xs font-semibold text-white transition-colors hover:bg-white/15 sm:inline-flex"
            >
              eeif.org
            </a>
          )}
        </div>
      </div>

      {/* Barre de navigation mobile en pilules douces */}
      {(isCampTeam || isQg) && (
        <div className="flex items-center justify-around border-t border-white/10 bg-[#0d1b38] px-3 py-2 text-xs md:hidden">
          {isCampTeam ? (
            <>
              <button
                type="button"
                onClick={isValidated ? goToAfterCamp : returnToHub}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-heading font-semibold transition-colors ${
                  !showLeaderboard
                    ? 'bg-white text-[#14274e]'
                    : 'text-white/80 hover:bg-white/10'
                }`}
              >
                {isValidated ? (
                  <ClipboardCheck className="h-3.5 w-3.5 text-[#56705b]" />
                ) : (
                  <Home className="h-3.5 w-3.5 text-[#56705b]" />
                )}
                <span>Mon camp</span>
              </button>
              <button
                type="button"
                onClick={openLeaderboard}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-heading font-semibold transition-colors ${
                  showLeaderboard
                    ? 'bg-white text-[#14274e]'
                    : 'text-white/80 hover:bg-white/10'
                }`}
              >
                <Trophy className="h-3.5 w-3.5 text-[#e8a33d]" />
                <span>Classement</span>
              </button>
              <button
                type="button"
                onClick={() => setSupportGuideOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-heading font-semibold text-white/80 hover:bg-white/10"
              >
                <BookOpen className="h-3.5 w-3.5 text-[#a9c0a6]" />
                <span>Guide</span>
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={closeLeaderboard}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 font-heading font-semibold transition-colors ${
                  !showLeaderboard
                    ? 'bg-white text-[#14274e]'
                    : 'text-white/80 hover:bg-white/10'
                }`}
              >
                <ShieldCheck className="h-3.5 w-3.5 text-[#56705b]" />
                <span>Dashboard QG</span>
              </button>
              <button
                type="button"
                onClick={openLeaderboard}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 font-heading font-semibold transition-colors ${
                  showLeaderboard
                    ? 'bg-white text-[#14274e]'
                    : 'text-white/80 hover:bg-white/10'
                }`}
              >
                <Trophy className="h-3.5 w-3.5 text-[#e8a33d]" />
                <span>Classement</span>
              </button>
            </>
          )}
        </div>
      )}
    </header>
  )
}
