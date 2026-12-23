import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  Compass,
  IdCard,
  Leaf,
  LogIn,
  PlusCircle,
  ShieldCheck,
  Sparkles,
  Tent,
  UserPlus,
  Users,
} from 'lucide-react'
import React, { useState } from 'react'
import { APP_CONFIG } from '../config'
import { useApp } from '../context/appContextDef'
import { DEMO_ACCOUNTS } from '../services/db'
import type { CampBranch, ScoutRole } from '../types'

type AuthTab = 'login' | 'register'

export function AuthPage() {
  const { allCamps, getNextCampCode, login, register } = useApp()
  const [tab, setTab] = useState<AuthTab>('login')
  const [error, setError] = useState<string | null>(null)

  // Connexion Passeport EI
  const [loginIdentifier, setLoginIdentifier] = useState('')
  const [loginPassword, setLoginPassword] = useState('')

  // Inscription Passeport EI
  const [prenom, setPrenom] = useState('')
  const [nom, setNom] = useState('')
  const [regEmail, setRegEmail] = useState('')
  const [passeportEiId, setPasseportEiId] = useState('')
  const [roleScout, setRoleScout] = useState<ScoutRole>('ANIMATEUR')
  const [campMode, setCampMode] = useState<'existing' | 'new'>('existing')
  const [selectedCampId, setSelectedCampId] = useState<string>(
    () => allCamps[0]?.id ?? '',
  )
  const [newCampBranch, setNewCampBranch] = useState<CampBranch>('BM')
  const [groupeLocal, setGroupeLocal] = useState('')

  const needsCampLink = roleScout === 'CDC' || roleScout === 'ANIMATEUR'
  const nextCampCodePreview = getNextCampCode(newCampBranch)

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    if (!loginIdentifier.trim()) {
      setError('Veuillez saisir votre email ou identifiant Passeport EI.')
      return
    }
    const res = login(loginIdentifier)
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
      passeportEiId: passeportEiId.trim() || undefined,
      role_scout: roleScout,
      campMode: needsCampLink ? campMode : undefined,
      campId:
        needsCampLink && campMode === 'existing'
          ? selectedCampId || allCamps[0]?.id
          : undefined,
      newCampBranch:
        needsCampLink && campMode === 'new' ? newCampBranch : undefined,
      groupeLocal,
    })
    if (res.error) setError(res.error)
  }

  const handleDemoQuickLogin = (identifier: string) => {
    setError(null)
    setLoginIdentifier(identifier)
    setLoginPassword('••••••••')
    login(identifier)
  }

  return (
    <div className="w-full">
      {/* Bandeau héro bleu royal inspiré de eeif.org */}
      <section className="bg-[#4a5d23] text-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:items-center lg:py-16">
          {/* Colonne éditoriale EEIF */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5"
          >
            <span className="inline-block rounded-full bg-[#14274e] px-3 py-1 font-heading text-xs font-bold tracking-[0.14em] text-white uppercase ring-1 ring-white/20">
              Toujours prêts · {APP_CONFIG.ORGANIZATION_SHORT}
            </span>
            <h1 className="mt-3 font-heading text-3xl font-bold leading-[1.1] text-white sm:text-4xl lg:text-[2.6rem]">
              {APP_CONFIG.APP_NAME} : votre camp éco-responsable en équipe
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-white/88">
              Connectez-vous avec votre <strong>Passeport EI</strong> pour
              accéder au dossier partagé de votre camp (<strong>BC</strong> ou{' '}
              <strong>BM</strong>) : chaque animateur et Chef de Camp peut
              modifier les 10 missions et poursuivre le travail de son équipe.
            </p>

            {/* 3 repères synthétiques */}
            <div className="mt-8 grid grid-cols-3 gap-4 border-t border-white/20 pt-6">
              <div>
                <p className="font-heading text-2xl font-bold text-[#dce8ff]">
                  BC / BM
                </p>
                <p className="mt-0.5 text-xs text-white/80">
                  Dossier par camp
                </p>
              </div>
              <div>
                <p className="font-heading text-2xl font-bold text-white">10</p>
                <p className="mt-0.5 text-xs text-white/80">
                  Missions partagées
                </p>
              </div>
              <div>
                <p className="font-heading text-2xl font-bold text-white">
                  100%
                </p>
                <p className="mt-0.5 text-xs text-white/80">
                  Validé par le QG
                </p>
              </div>
            </div>
          </motion.div>

          {/* Carte Connexion / Inscription Passeport EI */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <div className="overflow-hidden rounded-[14px] border border-[#dfe4da] bg-white text-[#1c1f2a] shadow-lg">
              <div className="h-[5px] w-full bg-[#14274e]" />

              {/* Bandeau Passeport EI */}
              <div className="flex items-center justify-between gap-2 border-b border-[#dfe4da] bg-[#eef2e6]/55 px-6 py-2.5">
                <span className="inline-flex items-center gap-2 font-heading text-xs font-bold text-[#4a5d23]">
                  <IdCard className="h-4 w-4 text-[#14274e]" />
                  Authentification unifiée · Passeport EI
                </span>
                <span className="rounded-full bg-white px-2.5 py-0.5 font-heading text-[10px] font-bold text-[#4a5d23] ring-1 ring-[#4a5d23]/15">
                  Accès Camp BC / BM
                </span>
              </div>

              {/* Onglets Connexion / Inscription */}
              <div className="grid grid-cols-2 border-b border-[#dfe4da] bg-[#f6f8f4]">
                <button
                  type="button"
                  id="tab-login"
                  onClick={() => {
                    setTab('login')
                    setError(null)
                  }}
                  className={`flex items-center justify-center gap-2 py-3.5 font-heading text-sm font-semibold transition-colors ${
                    tab === 'login'
                      ? 'border-b-[3px] border-[#4a5d23] bg-white text-[#4a5d23]'
                      : 'text-[#555c53] hover:text-[#1c1f2a]'
                  }`}
                >
                  <LogIn className="h-4 w-4" />
                  Connexion Passeport EI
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
                      ? 'border-b-[3px] border-[#4a5d23] bg-white text-[#4a5d23]'
                      : 'text-[#555c53] hover:text-[#1c1f2a]'
                  }`}
                >
                  <UserPlus className="h-4 w-4" />
                  Relier un compte / Camp
                </button>
              </div>

              <div className="p-6 sm:p-7">
                {error && (
                  <div
                    role="alert"
                    className="mb-4 rounded-lg border-l-4 border-[#14274e] bg-[#eaf0f9] px-4 py-3 text-sm text-[#14274e]"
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
                          Email ou identifiant Passeport EI
                        </label>
                        <input
                          id="login-email"
                          type="text"
                          required
                          placeholder="prenom.nom@eeif.org ou EI-2026-1042"
                          value={loginIdentifier}
                          onChange={(e) => setLoginIdentifier(e.target.value)}
                          className="mt-1.5 w-full rounded-[8px] border border-[#727c69]/60 bg-white px-3.5 py-2.5 text-sm text-[#1c1f2a] outline-none transition-colors focus:border-[#4a5d23] focus:ring-2 focus:ring-[#4a5d23]/15"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="login-password"
                          className="block font-heading text-xs font-semibold text-[#1c1f2a]"
                        >
                          Mot de passe Passeport EI
                        </label>
                        <input
                          id="login-password"
                          type="password"
                          placeholder="Votre mot de passe Passeport EI"
                          value={loginPassword}
                          onChange={(e) => setLoginPassword(e.target.value)}
                          className="mt-1.5 w-full rounded-[8px] border border-[#727c69]/60 bg-white px-3.5 py-2.5 text-sm text-[#1c1f2a] outline-none transition-colors focus:border-[#4a5d23] focus:ring-2 focus:ring-[#4a5d23]/15"
                        />
                      </div>

                      <button
                        type="submit"
                        id="btn-login-submit"
                        className="ei-btn ei-btn--accent w-full py-2.5 text-sm"
                      >
                        <IdCard className="h-4 w-4" />
                        Se connecter avec Passeport EI
                        <ArrowRight className="h-4 w-4" />
                      </button>

                      {/* Comptes de démonstration discrets */}
                      <div className="mt-5 border-t border-[#dfe4da] pt-4">
                        <p className="flex items-center gap-1.5 font-heading text-[11px] font-semibold tracking-wide text-[#555c53] uppercase">
                          <Sparkles className="h-3.5 w-3.5 text-[#14274e]" />
                          Comptes Passeport EI de démonstration (accès rapide)
                        </p>
                        <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
                          {DEMO_ACCOUNTS.map((demo) => {
                            const isQg = demo.role === 'QG_ADMIN'
                            const isAfterCamp = demo.phase === 'apres'
                            const isAnimateur = demo.role === 'ANIMATEUR'
                            return (
                              <button
                                key={demo.email}
                                type="button"
                                id={`btn-demo-${demo.id}`}
                                onClick={() => handleDemoQuickLogin(demo.email)}
                                className="group flex flex-col items-start rounded-xl border border-[#dfe4da] bg-[#f6f8f4] p-3 text-left transition-all hover:border-[#4a5d23] hover:bg-[#eef2e6]/50"
                              >
                                <div className="flex w-full items-center justify-between gap-1.5">
                                  <span className="font-heading text-xs font-bold text-[#4a5d23]">
                                    {demo.label}
                                  </span>
                                  <span
                                    className={`rounded-full px-2 py-0.5 font-heading text-[10px] font-bold ${
                                      isAfterCamp
                                        ? 'bg-emerald-100 text-emerald-800'
                                        : isQg
                                          ? 'bg-[#eaf0f9] text-[#14274e]'
                                          : isAnimateur
                                            ? 'bg-sky-100 text-sky-900'
                                            : 'bg-[#eef2e6] text-[#4a5d23]'
                                    }`}
                                  >
                                    {demo.roleBadge}
                                  </span>
                                </div>
                                <span className="mt-0.5 text-[10px] font-medium text-[#555c53]">
                                  {demo.passeportEiId} · {demo.email}
                                </span>
                                <span className="mt-1 text-[11px] font-medium text-[#1c1f2a]/85">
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
                            placeholder="Ex. Yohann"
                            value={prenom}
                            onChange={(e) => setPrenom(e.target.value)}
                            className="mt-1 w-full rounded-[8px] border border-[#727c69]/60 px-3 py-2 text-sm outline-none focus:border-[#4a5d23] focus:ring-2 focus:ring-[#4a5d23]/15"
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
                            placeholder="Ex. Sebban"
                            value={nom}
                            onChange={(e) => setNom(e.target.value)}
                            className="mt-1 w-full rounded-[8px] border border-[#727c69]/60 px-3 py-2 text-sm outline-none focus:border-[#4a5d23] focus:ring-2 focus:ring-[#4a5d23]/15"
                          />
                        </div>
                      </div>

                      <div className="grid gap-3 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="reg-email"
                            className="block font-heading text-xs font-semibold text-[#1c1f2a]"
                          >
                            Email Passeport EI
                          </label>
                          <input
                            id="reg-email"
                            type="email"
                            required
                            placeholder="prenom.nom@eeif.org"
                            value={regEmail}
                            onChange={(e) => setRegEmail(e.target.value)}
                            className="mt-1 w-full rounded-[8px] border border-[#727c69]/60 px-3 py-2 text-sm outline-none focus:border-[#4a5d23] focus:ring-2 focus:ring-[#4a5d23]/15"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="reg-passeport-id"
                            className="block font-heading text-xs font-semibold text-[#1c1f2a]"
                          >
                            N° Passeport EI{' '}
                            <span className="font-normal text-[#555c53]">
                              (optionnel)
                            </span>
                          </label>
                          <input
                            id="reg-passeport-id"
                            type="text"
                            placeholder="Ex. EI-2026-2450"
                            value={passeportEiId}
                            onChange={(e) => setPasseportEiId(e.target.value)}
                            className="mt-1 w-full rounded-[8px] border border-[#727c69]/60 px-3 py-2 text-sm outline-none focus:border-[#4a5d23] focus:ring-2 focus:ring-[#4a5d23]/15"
                          />
                        </div>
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
                          className="mt-1 w-full rounded-[8px] border border-[#727c69]/60 bg-white px-3 py-2 text-sm outline-none focus:border-[#4a5d23] focus:ring-2 focus:ring-[#4a5d23]/15"
                        >
                          <option value="ANIMATEUR">
                            Animateur de camp — Accès partagé au camp BC / BM
                          </option>
                          <option value="CDC">
                            Chef de Camp (CDC) — Accès partagé au camp BC / BM
                          </option>
                          <option value="QG_ADMIN">
                            Administrateur QG (QG_ADMIN) — Supervision nationale
                          </option>
                          <option value="AUTRE">
                            Autre rôle (Parent, Éclaireur, Externe…)
                          </option>
                        </select>
                      </div>

                      {/* Rattachement au camp (BC / BM + numéro automatique) */}
                      {needsCampLink && (
                        <div className="rounded-xl border border-[#dfe4da] bg-[#f6f8f4] p-3.5">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 font-heading text-xs font-bold text-[#4a5d23]">
                              <Tent className="h-3.5 w-3.5 text-[#14274e]" />
                              Camp relié à ce compte
                            </span>
                            <div className="flex gap-1">
                              <button
                                type="button"
                                onClick={() => setCampMode('existing')}
                                className={`rounded-full px-2.5 py-1 font-heading text-[11px] font-semibold transition-colors ${
                                  campMode === 'existing'
                                    ? 'bg-[#4a5d23] text-white'
                                    : 'bg-white text-[#555c53] ring-1 ring-[#dfe4da]'
                                }`}
                              >
                                Rejoindre un camp
                              </button>
                              <button
                                type="button"
                                onClick={() => setCampMode('new')}
                                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-heading text-[11px] font-semibold transition-colors ${
                                  campMode === 'new'
                                    ? 'bg-[#4a5d23] text-white'
                                    : 'bg-white text-[#555c53] ring-1 ring-[#dfe4da]'
                                }`}
                              >
                                <PlusCircle className="h-3 w-3" />
                                Nouveau camp
                              </button>
                            </div>
                          </div>

                          {campMode === 'existing' ? (
                            <div className="mt-2.5">
                              <select
                                id="reg-camp-select"
                                value={selectedCampId}
                                onChange={(e) =>
                                  setSelectedCampId(e.target.value)
                                }
                                className="w-full rounded-[8px] border border-[#727c69]/60 bg-white px-3 py-2 text-sm outline-none focus:border-[#4a5d23]"
                              >
                                {allCamps.map((c) => (
                                  <option key={c.id} value={c.id}>
                                    {c.code} —{' '}
                                    {c.branch === 'BC'
                                      ? 'Branche Cadette'
                                      : 'Branche Moyenne'}
                                    {c.groupeLocal ? ` (${c.groupeLocal})` : ''}
                                  </option>
                                ))}
                              </select>
                              <p className="mt-1 text-[11px] text-[#555c53]">
                                Vous accéderez immédiatement aux missions déjà
                                commencées par les autres animateurs de ce camp.
                              </p>
                            </div>
                          ) : (
                            <div className="mt-2.5 space-y-2.5">
                              <div className="grid grid-cols-2 gap-2">
                                <button
                                  type="button"
                                  onClick={() => setNewCampBranch('BC')}
                                  className={`rounded-lg border px-3 py-2 text-left transition-all ${
                                    newCampBranch === 'BC'
                                      ? 'border-[#4a5d23] bg-white ring-2 ring-[#4a5d23]/15'
                                      : 'border-[#dfe4da] bg-white/70 hover:bg-white'
                                  }`}
                                >
                                  <span className="font-heading text-xs font-bold text-[#4a5d23]">
                                    BC · Branche Cadette
                                  </span>
                                  <span className="mt-0.5 block text-[11px] text-[#555c53]">
                                    Prochain :{' '}
                                    <strong className="text-[#1c1f2a]">
                                      {getNextCampCode('BC')}
                                    </strong>
                                  </span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setNewCampBranch('BM')}
                                  className={`rounded-lg border px-3 py-2 text-left transition-all ${
                                    newCampBranch === 'BM'
                                      ? 'border-[#4a5d23] bg-white ring-2 ring-[#4a5d23]/15'
                                      : 'border-[#dfe4da] bg-white/70 hover:bg-white'
                                  }`}
                                >
                                  <span className="font-heading text-xs font-bold text-[#4a5d23]">
                                    BM · Branche Moyenne
                                  </span>
                                  <span className="mt-0.5 block text-[11px] text-[#555c53]">
                                    Prochain :{' '}
                                    <strong className="text-[#1c1f2a]">
                                      {getNextCampCode('BM')}
                                    </strong>
                                  </span>
                                </button>
                              </div>

                              <input
                                id="reg-gl"
                                type="text"
                                placeholder="Groupe Local (optionnel, ex. GL Robert Gamzon)"
                                value={groupeLocal}
                                onChange={(e) => setGroupeLocal(e.target.value)}
                                className="w-full rounded-[8px] border border-[#727c69]/55 bg-white px-3 py-1.5 text-xs outline-none focus:border-[#4a5d23]"
                              />

                              <p className="text-[11px] font-medium text-[#4a5d23]">
                                Nom généré automatiquement :{' '}
                                <span className="rounded-full bg-[#14274e] px-2 py-0.5 font-heading font-bold text-white">
                                  {nextCampCodePreview}
                                </span>
                              </p>
                            </div>
                          )}
                        </div>
                      )}

                      <button
                        type="submit"
                        id="btn-register-submit"
                        className="ei-btn ei-btn--primaire w-full py-2.5 text-sm"
                      >
                        Créer mon accès Passeport EI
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
            <div className="h-[5px] bg-[#4a5d23]" />
            <div className="p-6">
              <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#eef2e6] text-[#4a5d23]">
                <Users className="h-5 w-5" />
              </div>
              <h3 className="font-heading text-base font-bold text-[#4a5d23]">
                1. Un dossier partagé par camp (BC / BM)
              </h3>
              <p className="mt-2 text-sm text-[#555c53]">
                Chaque animateur et Chef de Camp se connecte avec son Passeport
                EI sur le camp (<code>BC 1</code>, <code>BM 1</code>…) : toutes
                les modifications sont sauvegardées pour l’ensemble de l’équipe.
              </p>
            </div>
          </article>

          <article className="ei-card overflow-hidden">
            <div className="h-[5px] bg-[#14274e]" />
            <div className="p-6">
              <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#eaf0f9] text-[#1c3566]">
                <Compass className="h-5 w-5" />
              </div>
              <h3 className="font-heading text-base font-bold text-[#4a5d23]">
                2. Avant & Après le camp avec preuves terrain
              </h3>
              <p className="mt-2 text-sm text-[#555c53]">
                Choisissez ensemble vos 10 missions (min. 1 par module), puis
                envoyez vos photos, vidéos ou fichiers depuis le camp pour faire
                valider chaque avancée.
              </p>
            </div>
          </article>

          <article className="ei-card overflow-hidden">
            <div className="h-[5px] bg-[#4a5d23]" />
            <div className="p-6">
              <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#eef2e6] text-[#4a5d23]">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <h3 className="font-heading text-base font-bold text-[#4a5d23]">
                3. Validation nationale par le QG EEIF
              </h3>
              <p className="mt-2 text-sm text-[#555c53]">
                Le Centre National consulte les preuves par camp, valide ou
                ajuste le pourcentage d’avancement et exporte les bilans.
              </p>
            </div>
          </article>
        </div>

        <p className="mt-6 flex items-center gap-2 text-xs text-[#555c53]">
          <Leaf className="h-4 w-4 text-[#4a5d23]" />
          Chaque compte Passeport EI relié au même camp retrouve instantanément
          les sélections, missions personnalisées et preuves de toute l’équipe.
        </p>
      </section>
    </div>
  )
}
