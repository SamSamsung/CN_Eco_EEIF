import { APP_CONFIG } from '../config'

export function Footer() {
  return (
    <footer className="mt-auto bg-[#4a5d23] text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-6 text-xs text-white/85 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <p className="font-heading font-semibold text-white">
            {APP_CONFIG.APP_NAME} — {APP_CONFIG.ORGANIZATION_FULL}
          </p>
          <p className="mt-0.5 text-white/75">
            {APP_CONFIG.ORGANIZATION_SLOGAN} · Mouvement membre du Scoutisme
            Français.
          </p>
        </div>
        <div className="flex items-center gap-4">
          <a
            href={APP_CONFIG.ORGANIZATION_URL}
            target="_blank"
            rel="noreferrer"
            className="font-heading font-semibold text-[#dce8ff] underline decoration-white/45 underline-offset-2 hover:text-white"
          >
            eeif.org
          </a>
          <span className="text-white/40">|</span>
          <span>Centre National · 27 av. de Ségur, Paris</span>
        </div>
      </div>
    </footer>
  )
}
