import { motion } from 'framer-motion'
import { ArrowLeft, Lock, ShieldAlert } from 'lucide-react'
import { APP_CONFIG } from '../config'
import { useApp } from '../context/appContextDef'

export function RestrictedAccessPage() {
  const { user, logout } = useApp()

  return (
    <div className="mx-auto flex min-h-[calc(100vh-140px)] max-w-2xl items-center justify-center px-4 py-12">
      <motion.section
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="ei-card w-full overflow-hidden"
      >
        <div className="h-[5px] w-full bg-[#ff7f00]" />
        <div className="p-6 sm:p-10">
          <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[#fff3e6] text-[#b25400]">
            <ShieldAlert className="h-7 w-7" />
          </div>

          <p className="font-heading text-xs font-bold tracking-widest text-[#b25400] uppercase">
            Accès restreint · Passeport EI · {APP_CONFIG.APP_NAME}
          </p>
          <h1 className="mt-1 font-heading text-2xl font-bold text-[#002798] sm:text-3xl">
            Cet espace est réservé aux équipes de camp et au QG
          </h1>

          <p className="mt-4 text-base text-[#5a5f70]">
            Bonjour{' '}
            <strong className="font-semibold text-[#1c1f2a]">
              {user?.prenom} {user?.nom}
            </strong>{' '}
            ({user?.passeportEiId}). Votre compte Passeport EI est enregistré
            avec le rôle{' '}
            <span className="inline-flex items-center gap-1 rounded-full bg-[#eef0f8] px-2.5 py-0.5 font-heading text-xs font-bold text-[#1c1f2a]">
              <Lock className="h-3 w-3 text-[#5a5f70]" />
              {user?.role_scout ?? 'AUTRE'}
            </span>{' '}
            sans camp rattaché.
          </p>

          <div className="mt-6 rounded-xl border-l-4 border-[#ff7f00] bg-[#fff3e6] p-4 text-sm text-[#9a4800]">
            <p className="font-heading font-semibold text-[#1c1f2a]">
              Pourquoi cet accès est-il limité ?
            </p>
            <p className="mt-1">
              L’application <strong>{APP_CONFIG.APP_NAME}</strong> centralise
              les engagements éco-responsables des camps (<strong>BC</strong> /{' '}
              <strong>BM</strong>) des {APP_CONFIG.ORGANIZATION_FULL}. Seuls les{' '}
              <strong>Chefs de Camp (CDC)</strong>, les{' '}
              <strong>Animateurs reliés à un camp</strong> et les
              administrateurs du <strong>Centre National (QG)</strong> peuvent y
              accéder via Passeport EI.
            </p>
          </div>

          <p className="mt-5 text-sm text-[#5a5f70]">
            Si vous encadrez un camp cette saison, reconnectez-vous avec votre
            compte Passeport EI rattaché à votre camp BC ou BM.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              id="btn-restricted-logout"
              onClick={logout}
              className="ei-btn ei-btn--primaire px-5 py-2.5 text-sm"
            >
              <ArrowLeft className="h-4 w-4" />
              Changer de compte Passeport EI
            </button>
            <a
              href={APP_CONFIG.ORGANIZATION_URL}
              target="_blank"
              rel="noreferrer"
              className="ei-btn ei-btn--secondaire px-5 py-2.5 text-sm"
            >
              Retourner sur eeif.org
            </a>
          </div>
        </div>
      </motion.section>
    </div>
  )
}
