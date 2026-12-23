import {
  BookOpen,
  ClipboardCheck,
  Home,
  LogOut,
  ShieldCheck,
  Tent,
} from 'lucide-react'
import { isCampTeamRole, useApp } from '../context/appContextDef'
import { EeifBrandMark } from './EeifBrandMark'

export function Header() {
  const {
    user,
    camp,
    report,
    activeCdcView,
    returnToHub,
    goToAfterCamp,
    setSupportGuideOpen,
    logout,
  } = useApp()

  const isCampTeam = Boolean(isCampTeamRole(user?.role_scout) && camp)
  const isQg = user?.role_scout === 'QG_ADMIN'
  const isValidated = report?.status === 'VALIDE'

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
            }
          }}
          className="rounded-lg text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ff7f00] focus-visible:ring-offset-2 focus-visible:ring-offset-[#002798]"
          aria-label="Retour à l'accueil CN Eco"
        >
          <EeifBrandMark />
        </button>

        {/* Navigation centrale */}
        {isCampTeam && (
          <nav
            aria-label="Navigation principale"
            className="hidden items-center gap-1 md:flex"
          >
            {!isValidated ? (
              <>
                <button
                  type="button"
                  onClick={returnToHub}
                  className={`relative flex items-center gap-2 px-3.5 py-2 font-heading text-sm font-semibold transition-colors ${
                    activeCdcView === 'hub'
                      ? 'text-white'
                      : 'text-white/80 hover:text-white'
                  }`}
                >
                  <Home className="h-4 w-4" />
                  Avant le camp
                  {activeCdcView === 'hub' && (
                    <span className="absolute right-3 bottom-0 left-3 h-[3px] rounded-full bg-[#ff7f00]" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setSupportGuideOpen(true)}
                  className="flex items-center gap-2 px-3.5 py-2 font-heading text-sm font-semibold text-white/85 transition-colors hover:text-white"
                >
                  <BookOpen className="h-4 w-4 text-[#ff7f00]" />
                  Fiche bons de commande
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={goToAfterCamp}
                  className="relative flex items-center gap-2 px-3.5 py-2 font-heading text-sm font-semibold text-white"
                >
                  <ClipboardCheck className="h-4 w-4 text-[#ff7f00]" />
                  Après le camp · Suivi
                  <span className="absolute right-3 bottom-0 left-3 h-[3px] rounded-full bg-[#ff7f00]" />
                </button>
                <button
                  type="button"
                  onClick={() => setSupportGuideOpen(true)}
                  className="flex items-center gap-2 px-3.5 py-2 font-heading text-sm font-semibold text-white/85 transition-colors hover:text-white"
                >
                  <BookOpen className="h-4 w-4" />
                  Fiche bons de commande
                </button>
              </>
            )}
          </nav>
        )}

        {isQg && (
          <div className="hidden items-center gap-2 md:flex">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 font-heading text-xs font-semibold text-white">
              <ShieldCheck className="h-4 w-4 text-[#ff7f00]" />
              Espace National · Dashboard QG
            </span>
          </div>
        )}

        {/* Groupe pilule signature eeif.org + badge Camp BC/BM */}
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
                <span>Déconnexion</span>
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
    </header>
  )
}
