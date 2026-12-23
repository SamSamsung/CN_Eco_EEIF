import { APP_CONFIG } from '../config'

export function Footer() {
  return (
    <footer className="mt-auto px-3 pt-6 sm:px-6">
      <div className="mx-auto max-w-6xl rounded-t-[32px] bg-[#14274e] px-6 py-7 text-white shadow-[0_-10px_30px_-16px_rgba(20,39,78,0.35)] sm:px-8">
        <div className="flex flex-col gap-4 text-xs sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-heading text-sm font-bold text-white">
              {APP_CONFIG.APP_NAME} — {APP_CONFIG.ORGANIZATION_FULL}
            </p>
            <p className="mt-1 text-[#a9c0a6]">
              {APP_CONFIG.ORGANIZATION_SLOGAN} · Mouvement membre du Scoutisme
              Français.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-white/80">
            <a
              href={APP_CONFIG.ORGANIZATION_URL}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-white/10 px-3.5 py-1.5 font-heading font-semibold text-[#e8a33d] transition-colors hover:bg-white/15"
            >
              eeif.org
            </a>
            <span className="hidden text-white/30 sm:inline">•</span>
            <span>Centre National · 27 av. de Ségur, Paris</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
