import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  Compass,
  Leaf,
  LogIn,
  ShieldCheck,
  Sparkles,
  UserPlus,
} from 'lucide-react'
import React, { useState } from 'react'
import { APP_CONFIG } from '../config'
import { useApp } from '../context/appContextDef'
import { DEMO_ACCOUNTS } from '../services/db'
import type { ScoutRole } from '../types'

type AuthTab = 'login' | 'register'

export function AuthPage() {
  const { login, register } = useApp()
  const [tab, setTab] = useState<AuthTab>('login')
  const [error, setError] = useState<string | null>(null)

  // Connexion
  const [loginEmail, setLoginEmail] = useState('')
  const [loginPassword, setLoginPassword] = useState('')

  // Inscription
  const [prenom, setPrenom] = useState('')
  const [nom, setNom] = useState('')
  const [regEmail, setRegEmail] = useState('')
  const [groupeLocal, setGroupeLocal] = useState('')
  const [roleScout, setRoleScout] = useState<ScoutRole>('CDC')

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    if (!loginEmail.trim()) {
      setError('Veuillez saisir votre adresse email.')
      return
    }
    const res = login(loginEmail)
    if (res.error) setError(res.error)
  }

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    if (!prenom.trim() || !nom.trim() || !regEmail.trim()) {
      setError('Veuillez renseigner votre prénom, nom et adresse email.')
      return
    }
    const res = register({
      prenom,
      nom,
      email: regEmail,
      role_scout: roleScout,
      groupeLocal,
    })
    if (res.error) setError(res.error)
  }

  const handleDemoQuickLogin = (email: string) => {
    setError(null)
    setLoginEmail(email)
    setLoginPassword('••••••••')
    login(email)
  }

  return (
    <div className="w-full">
      {/* Bandeau héro bleu royal inspiré de eeif.org */}
      <section className="bg-[#002798] text-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:items-center lg:py-16">
          {/* Colonne éditoriale EEIF */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6"
          >
            <p className="font-heading text-xs font-bold tracking-[0.16em] text-[#ff7f00] uppercase">
              Toujours prêts · {APP_CONFIG.ORGANIZATION_SHORT}
            </p>
            <h1 className="mt-3 font-heading text-3xl font-bold leading-[1.1] text-white sm:text-4xl lg:text-[2.75rem]">
              {APP_CONFIG.APP_NAME} : préparer et suivre votre camp éco-responsable
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-white/88">
              La plateforme nationale des{' '}
              <strong>{APP_CONFIG.ORGANIZATION_FULL}</strong> pour accompagner les
              Chefs de Camp (CDC) avant, pendant et après le camp sur 6 thématiques
              concrètes : Bois, Feu/Gaz, Eau, Alimentation, Goodies/Matos et Déchets.
            </p>

            {/* 3 repères synthétiques */}
            <div className="mt-8 grid grid-cols-3 gap-4 border-t border-white/15 pt-6">
              <div>
                <p className="font-heading text-2xl font-bold text-[#ff7f00]">6</p>
                <p className="mt-0.5 text-xs text-white/80">
                  Modules terrain
                </p>
              </div>
              <div>
                <p className="font-heading text-2xl font-bold text-white">10</p>
                <p className="mt-0.5 text-xs text-white/80">
                  Missions par camp
                </p>
              </div>
              <div>
                <p className="font-heading text-2xl font-bold text-white">100%</p>
                <p className="mt-0.5 text-xs text-white/80">
                  Suivi partagé QG
                </p>
              </div>
            </div>
          </motion.div>

          {/* Carte Connexion / Inscription */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-6"
          >
            <div className="overflow-hidden rounded-[14px] border border-[#e2e4ec] bg-white text-[#1c1f2a] shadow-lg">
              <div className="h-[5px] w-full bg-[#ff7f00]" />

              {/* Onglets Connexion / Inscription */}
              <div className="grid grid-cols-2 border-b border-[#e2e4ec] bg-[#f6f7fb]">
                <button
                  type="button"
                  id="tab-login"
                  onClick={() => {
                    setTab('login')
                    setError(null)
                  }}
                  className={`flex items-center justify-center gap-2 py-3.5 font-heading text-sm font-semibold transition-colors ${
                    tab === 'login'
                      ? 'border-b-[3px] border-[#002798] bg-white text-[#002798]'
                      : 'text-[#5a5f70] hover:text-[#1c1f2a]'
                  }`}
                >
                  <LogIn className="h-4 w-4" />
                  Connexion
                </button>
                <button
                  type="button"
                  id="tab-register"
                  onClick={() => {
                    setTab('register')
                    setError(null)
                  }}
                  className={`flex items-center justify-center gap-2 py-3.5 font-heading text-sm font-semibold transition-colors ${
                    tab === 'register'
                      ? 'border-b-[3px] border-[#002798] bg-white text-[#002798]'
                      : 'text-[#5a5f70] hover:text-[#1c1f2a]'
                  }`}
                >
                  <UserPlus className="h-4 w-4" />
                  Inscription
                </button>
              </div>

              <div className="p-6 sm:p-7">
                {error && (
                  <div
                    role="alert"
                    className="mb-4 rounded-lg border-l-4 border-[#ff7f00] bg-[#fff3e6] px-4 py-3 text-sm text-[#9a4800]"
                  >
                    {error}
                  </div>
                )}

                <AnimatePresence mode="wait">
                  {tab === 'login' ? (
                    <motion.form
                      key="login-form"
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 8 }}
                      transition={{ duration: 0.2 }}
                      onSubmit={handleLoginSubmit}
                      className="space-y-4"
                    >
                      <div>
                        <label
                          htmlFor="login-email"
                          className="block font-heading text-xs font-semibold text-[#1c1f2a]"
                        >
                          Adresse email EEIF
                        </label>
                        <input
                          id="login-email"
                          type="email"
                          required
                          placeholder="prenom.nom@eeif.org"
                          value={loginEmail}
                          onChange={(e) => setLoginEmail(e.target.value)}
                          className="mt-1.5 w-full rounded-[8px] border border-[#767d93]/60 bg-white px-3.5 py-2.5 text-sm text-[#1c1f2a] outline-none transition-colors focus:border-[#002798] focus:ring-2 focus:ring-[#002798]/15"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="login-password"
                          className="block font-heading text-xs font-semibold text-[#1c1f2a]"
                        >
                          Mot de passe
                        </label>
                        <input
                          id="login-password"
                          type="password"
                          placeholder="Votre mot de passe"
                          value={loginPassword}
                          onChange={(e) => setLoginPassword(e.target.value)}
                          className="mt-1.5 w-full rounded-[8px] border border-[#767d93]/60 bg-white px-3.5 py-2.5 text-sm text-[#1c1f2a] outline-none transition-colors focus:border-[#002798] focus:ring-2 focus:ring-[#002798]/15"
                        />
                      </div>

                      <button
                        type="submit"
                        id="btn-login-submit"
                        className="ei-btn ei-btn--accent w-full py-2.5 text-sm"
                      >
                        Se connecter à {APP_CONFIG.APP_NAME}
                        <ArrowRight className="h-4 w-4" />
                      </button>

                      {/* Comptes de démonstration discrets */}
                      <div className="mt-5 border-t border-[#e2e4ec] pt-4">
                        <p className="flex items-center gap-1.5 font-heading text-[11px] font-semibold tracking-wide text-[#5a5f70] uppercase">
                          <Sparkles className="h-3.5 w-3.5 text-[#ff7f00]" />
                          Comptes de démonstration (accès rapide)
                        </p>
                        <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
                          {DEMO_ACCOUNTS.map((demo) => {
                            const isQg = demo.role === 'QG_ADMIN'
                            const isAfterCamp = demo.phase === 'apres'
                            return (
                              <button
                                key={demo.email}
                                type="button"
                                id={`btn-demo-${demo.id}`}
                                onClick={() => handleDemoQuickLogin(demo.email)}
                                className={`group flex flex-col items-start rounded-xl border border-[#e2e4ec] bg-[#f6f7fb] p-3 text-left transition-all hover:border-[#002798] hover:bg-[#e8ecfa]/50 ${
                                  isQg ? 'sm:col-span-2' : ''
                                }`}
                              >
                                <div className="flex w-full items-center justify-between gap-2">
                                  <span className="font-heading text-xs font-bold text-[#002798]">
                                    {demo.label}
                                  </span>
                                  <span
                                    className={`rounded-full px-2 py-0.5 font-heading text-[10px] font-bold ${
                                      isAfterCamp
                                        ? 'bg-emerald-100 text-emerald-800'
                                        : isQg
                                          ? 'bg-[#fff3e6] text-[#9a4800]'
                                          : 'bg-[#e8ecfa] text-[#002798]'
                                    }`}
                                  >
                                    {demo.roleBadge}
                                  </span>
                                </div>
                                <span className="mt-0.5 text-[11px] text-[#5a5f70]">
                                  {demo.email}
                                </span>
                                <span className="mt-1 text-[11px] font-medium text-[#1c1f2a]/80">
                                  {demo.description}
                                </span>
                              </button>
                            )
                          })}
                        </div>
                      </div>
                    </motion.form>
                  ) : (
                    <motion.form
                      key="register-form"
                      initial={{ opacity: 0, x: 8 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -8 }}
                      transition={{ duration: 0.2 }}
                      onSubmit={handleRegisterSubmit}
                      className="space-y-3.5"
                    >
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label
                            htmlFor="reg-prenom"
                            className="block font-heading text-xs font-semibold text-[#1c1f2a]"
                          >
                            Prénom
                          </label>
                          <input
                            id="reg-prenom"
                            type="text"
                            required
                            placeholder="Ex. Sarah"
                            value={prenom}
                            onChange={(e) => setPrenom(e.target.value)}
                            className="mt-1 w-full rounded-[8px] border border-[#767d93]/60 px-3 py-2 text-sm outline-none focus:border-[#002798] focus:ring-2 focus:ring-[#002798]/15"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="reg-nom"
                            className="block font-heading text-xs font-semibold text-[#1c1f2a]"
                          >
                            Nom
                          </label>
                          <input
                            id="reg-nom"
                            type="text"
                            required
                            placeholder="Ex. Cohen"
                            value={nom}
                            onChange={(e) => setNom(e.target.value)}
                            className="mt-1 w-full rounded-[8px] border border-[#767d93]/60 px-3 py-2 text-sm outline-none focus:border-[#002798] focus:ring-2 focus:ring-[#002798]/15"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="reg-email"
                          className="block font-heading text-xs font-semibold text-[#1c1f2a]"
                        >
                          Adresse email
                        </label>
                        <input
                          id="reg-email"
                          type="email"
                          required
                          placeholder="prenom.nom@eeif.org"
                          value={regEmail}
                          onChange={(e) => setRegEmail(e.target.value)}
                          className="mt-1 w-full rounded-[8px] border border-[#767d93]/60 px-3 py-2 text-sm outline-none focus:border-[#002798] focus:ring-2 focus:ring-[#002798]/15"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="reg-gl"
                          className="block font-heading text-xs font-semibold text-[#1c1f2a]"
                        >
                          Groupe Local / Camp{' '}
                          <span className="font-normal text-[#5a5f70]">
                            (optionnel)
                          </span>
                        </label>
                        <input
                          id="reg-gl"
                          type="text"
                          placeholder="Ex. GL Robert Gamzon — Camp BM"
                          value={groupeLocal}
                          onChange={(e) => setGroupeLocal(e.target.value)}
                          className="mt-1 w-full rounded-[8px] border border-[#767d93]/60 px-3 py-2 text-sm outline-none focus:border-[#002798] focus:ring-2 focus:ring-[#002798]/15"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="reg-role"
                          className="block font-heading text-xs font-semibold text-[#1c1f2a]"
                        >
                          Rôle scout
                        </label>
                        <select
                          id="reg-role"
                          value={roleScout}
                          onChange={(e) =>
                            setRoleScout(e.target.value as ScoutRole)
                          }
                          className="mt-1 w-full rounded-[8px] border border-[#767d93]/60 bg-white px-3 py-2 text-sm outline-none focus:border-[#002798] focus:ring-2 focus:ring-[#002798]/15"
                        >
                          <option value="CDC">
                            Chef de Camp (CDC) — Accès complet camp
                          </option>
                          <option value="QG_ADMIN">
                            Administrateur QG (QG_ADMIN) — Supervision nationale
                          </option>
                          <option value="AUTRE">
                            Autre rôle scout (Animateur, Parent, Éclaireur…)
                          </option>
                        </select>
                        <p className="mt-1 text-[11px] text-[#5a5f70]">
                          Seuls les rôles <strong>CDC</strong> et{' '}
                          <strong>QG_ADMIN</strong> accèdent à la plateforme.
                        </p>
                      </div>

                      <button
                        type="submit"
                        id="btn-register-submit"
                        className="ei-btn ei-btn--primaire w-full py-2.5 text-sm"
                      >
                        Créer mon compte
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Section « Comment ça marche » fidèle au style cartes eeif.org */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <h2 className="ei-section-title text-xl sm:text-2xl">
          Comment fonctionne {APP_CONFIG.APP_NAME} ?
        </h2>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          <article className="ei-card overflow-hidden">
            <div className="h-[5px] bg-[#002798]" />
            <div className="p-6">
              <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#e8ecfa] text-[#002798]">
                <Compass className="h-5 w-5" />
              </div>
              <h3 className="font-heading text-base font-bold text-[#002798]">
                1. Avant le camp · Choisir 10 missions
              </h3>
              <p className="mt-2 text-sm text-[#5a5f70]">
                Parcourez les 6 modules écologiques, consultez la fiche-guide des
                bons de commande et sélectionnez 10 missions (au moins 1 par module),
                dont vos propres initiatives.
              </p>
            </div>
          </article>

          <article className="ei-card overflow-hidden">
            <div className="h-[5px] bg-[#ff7f00]" />
            <div className="p-6">
              <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#fff3e6] text-[#b25400]">
                <Leaf className="h-5 w-5" />
              </div>
              <h3 className="font-heading text-base font-bold text-[#002798]">
                2. Pendant & après le camp · Suivre sur le terrain
              </h3>
              <p className="mt-2 text-sm text-[#5a5f70]">
                Depuis votre téléphone sur le lieu de camp, mettez à jour en un geste
                la jauge d’avancement de chacune de vos 10 missions de 0 % à 100 %.
              </p>
            </div>
          </article>

          <article className="ei-card overflow-hidden">
            <div className="h-[5px] bg-[#002798]" />
            <div className="p-6">
              <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#e8ecfa] text-[#002798]">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <h3 className="font-heading text-base font-bold text-[#002798]">
                3. Vue QG · Piloter l’impact national
              </h3>
              <p className="mt-2 text-sm text-[#5a5f70]">
                Le Centre National suit en temps réel les comptes rendus de chaque
                Chef de Camp, repère les idées personnalisées et exporte les bilans.
              </p>
            </div>
          </article>
        </div>
      </section>
    </div>
  )
}
