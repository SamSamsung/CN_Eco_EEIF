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
    <div className="mx-auto w-full max-w-6xl px-4 py-7 sm:px-6 sm:py-10">
      {/* Grand écrin héro arrondi Bleu nuit sur Brume */}
      <section className="relative overflow-hidden rounded-[34px] bg-[#14274e] text-white shadow-[0_24px_60px_-24px_rgba(20,39,78,0.55)]">
        {/* Halos organiques Sauge & Ocre feu */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-[#56705b]/35 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -bottom-24 h-96 w-96 rounded-full bg-[#e8a33d]/18 blur-3xl"
        />

        <div className="relative grid gap-8 p-6 sm:p-10 lg:grid-cols-12 lg:items-center lg:gap-10 lg:p-12">
          {/* Colonne éditoriale */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 font-heading text-[11px] font-bold tracking-[0.14em] text-[#e8a33d] uppercase">
              <Sparkles className="h-3.5 w-3.5" />
              Toujours prêts · {APP_CONFIG.ORGANIZATION_SHORT}
            </span>
            <h1 className="mt-4 font-heading text-3xl font-bold leading-[1.12] text-white sm:text-4xl lg:text-[2.5rem]">
              {APP_CONFIG.APP_NAME} : votre camp éco-responsable en équipe
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/82 sm:text-base">
              Connectez-vous avec votre{' '}
              <strong className="text-white">Passeport EI</strong> pour accéder
              au dossier partagé de votre camp (
              <strong className="text-[#a9c0a6]">BC</strong> ou{' '}
              <strong className="text-[#a9c0a6]">BM</strong>) : chaque animateur
              et Chef de Camp choisit et fait avancer les 10 missions ensemble.
            </p>

            {/* 3 cartes repères arrondies */}
            <div className="mt-7 grid grid-cols-3 gap-3">
              <div className="rounded-2xl border border-white/10 bg-white/8 p-3.5 backdrop-blur-xs">
                <p className="font-heading text-xl font-bold text-[#e8a33d] sm:text-2xl">
                  BC / BM
                </p>
                <p className="mt-0.5 text-[11px] text-[#a9c0a6]">
                  Dossier par camp
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/8 p-3.5 backdrop-blur-xs">
                <p className="font-heading text-xl font-bold text-white sm:text-2xl">
                  10
                </p>
                <p className="mt-0.5 text-[11px] text-[#a9c0a6]">
                  Missions clés
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/8 p-3.5 backdrop-blur-xs">
                <p className="font-heading text-xl font-bold text-[#a9c0a6] sm:text-2xl">
                  / 100
                </p>
                <p className="mt-0.5 text-[11px] text-[#a9c0a6]">
                  Classement Éco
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
            <div className="overflow-hidden rounded-[28px] bg-white p-5 text-[#14274e] shadow-[0_20px_50px_-20px_rgba(13,27,56,0.45)] sm:p-7">
              {/* En-tête Passeport EI */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4">
                <span className="inline-flex items-center gap-2 font-heading text-xs font-bold text-[#14274e]">
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#edf3ec] text-[#56705b]">
                    <IdCard className="h-4 w-4" />
                  </span>
                  Authentification Passeport EI
                </span>
                <span className="rounded-full bg-[#fdf4e4] px-3 py-1 font-heading text-[11px] font-bold text-[#14274e]">
                  Accès Camp BC / BM
                </span>
              </div>

              {/* Sélecteur pilule Connexion / Inscription */}
              <div className="grid grid-cols-2 gap-1.5 rounded-full bg-[#f5f6f9] p-1.5">
                <button
                  type="button"
                  id="tab-login"
                  onClick={() => {
                    setTab('login')
                    setError(null)
                  }}
                  className={`flex items-center justify-center gap-2 rounded-full py-2.5 font-heading text-xs font-semibold transition-all sm:text-sm ${
                    tab === 'login'
                      ? 'bg-[#14274e] text-white shadow-xs'
                      : 'text-[#566376] hover:text-[#14274e]'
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
                  className={`flex items-center justify-center gap-2 rounded-full py-2.5 font-heading text-xs font-semibold transition-all sm:text-sm ${
                    tab === 'register'
                      ? 'bg-[#14274e] text-white shadow-xs'
                      : 'text-[#566376] hover:text-[#14274e]'
                  }`}
                >
                  <UserPlus className="h-4 w-4" />
                  Relier un compte
                </button>
              </div>

              <div className="mt-5">
                {error && (
                  <div
                    role="alert"
                    className="mb-4 rounded-2xl border border-[#e8a33d]/50 bg-[#fdf4e4] px-4 py-3 text-sm font-medium text-[#14274e]"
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
                          className="block font-heading text-xs font-semibold text-[#14274e]"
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
                          className="ei-input mt-1.5 px-4 py-3 text-sm"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="login-password"
                          className="block font-heading text-xs font-semibold text-[#14274e]"
                        >
                          Mot de passe Passeport EI
                        </label>
                        <input
                          id="login-password"
                          type="password"
                          placeholder="Votre mot de passe Passeport EI"
                          value={loginPassword}
                          onChange={(e) => setLoginPassword(e.target.value)}
                          className="ei-input mt-1.5 px-4 py-3 text-sm"
                        />
                      </div>

                      <button
                        type="submit"
                        id="btn-login-submit"
                        className="ei-btn ei-btn--accent w-full py-3 text-sm"
                      >
                        <IdCard className="h-4 w-4" />
                        Se connecter avec Passeport EI
                        <ArrowRight className="h-4 w-4" />
                      </button>

                      {/* Comptes de démonstration arrondis */}
                      <div className="mt-5 border-t border-[#e3e7ee] pt-4">
                        <p className="flex items-center gap-1.5 font-heading text-[11px] font-bold tracking-wide text-[#566376] uppercase">
                          <Sparkles className="h-3.5 w-3.5 text-[#e8a33d]" />
                          Comptes Passeport EI de démonstration
                        </p>
                        <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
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
                                className="group flex flex-col items-start rounded-2xl border border-[#e3e7ee] bg-[#f5f6f9]/85 p-3.5 text-left transition-all hover:border-[#a9c0a6] hover:bg-[#edf3ec]/65"
                              >
                                <div className="flex w-full items-center justify-between gap-1.5">
                                  <span className="font-heading text-xs font-bold text-[#14274e]">
                                    {demo.label}
                                  </span>
                                  <span
                                    className={`rounded-full px-2.5 py-0.5 font-heading text-[10px] font-bold ${
                                      isAfterCamp
                                        ? 'bg-[#edf3ec] text-[#56705b]'
                                        : isQg
                                          ? 'bg-[#14274e] text-white'
                                          : isAnimateur
                                            ? 'bg-[#fdf4e4] text-[#14274e]'
                                            : 'bg-white text-[#56705b] ring-1 ring-[#a9c0a6]/60'
                                    }`}
                                  >
                                    {demo.roleBadge}
                                  </span>
                                </div>
                                <span className="mt-1 text-[10px] font-medium text-[#566376]">
                                  {demo.passeportEiId} · {demo.email}
                                </span>
                                <span className="mt-1 text-[11px] font-medium text-[#14274e]/80">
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
                            className="block font-heading text-xs font-semibold text-[#14274e]"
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
                            className="ei-input mt-1 px-3.5 py-2.5 text-sm"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="reg-nom"
                            className="block font-heading text-xs font-semibold text-[#14274e]"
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
                            className="ei-input mt-1 px-3.5 py-2.5 text-sm"
                          />
                        </div>
                      </div>

                      <div className="grid gap-3 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="reg-email"
                            className="block font-heading text-xs font-semibold text-[#14274e]"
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
                            className="ei-input mt-1 px-3.5 py-2.5 text-sm"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="reg-passeport-id"
                            className="block font-heading text-xs font-semibold text-[#14274e]"
                          >
                            N° Passeport EI{' '}
                            <span className="font-normal text-[#566376]">
                              (optionnel)
                            </span>
                          </label>
                          <input
                            id="reg-passeport-id"
                            type="text"
                            placeholder="Ex. EI-2026-2450"
                            value={passeportEiId}
                            onChange={(e) => setPasseportEiId(e.target.value)}
                            className="ei-input mt-1 px-3.5 py-2.5 text-sm"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="reg-role"
                          className="block font-heading text-xs font-semibold text-[#14274e]"
                        >
                          Rôle scout
                        </label>
                        <select
                          id="reg-role"
                          value={roleScout}
                          onChange={(e) =>
                            setRoleScout(e.target.value as ScoutRole)
                          }
                          className="ei-input mt-1 px-3.5 py-2.5 text-sm"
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
                        <div className="rounded-2xl border border-[#a9c0a6]/60 bg-[#edf3ec]/55 p-4">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 font-heading text-xs font-bold text-[#14274e]">
                              <Tent className="h-4 w-4 text-[#56705b]" />
                              Camp relié à ce compte
                            </span>
                            <div className="flex gap-1.5">
                              <button
                                type="button"
                                onClick={() => setCampMode('existing')}
                                className={`rounded-full px-3 py-1 font-heading text-[11px] font-semibold transition-colors ${
                                  campMode === 'existing'
                                    ? 'bg-[#14274e] text-white'
                                    : 'bg-white text-[#566376] hover:text-[#14274e]'
                                }`}
                              >
                                Rejoindre
                              </button>
                              <button
                                type="button"
                                onClick={() => setCampMode('new')}
                                className={`inline-flex items-center gap-1 rounded-full px-3 py-1 font-heading text-[11px] font-semibold transition-colors ${
                                  campMode === 'new'
                                    ? 'bg-[#56705b] text-white'
                                    : 'bg-white text-[#566376] hover:text-[#14274e]'
                                }`}
                              >
                                <PlusCircle className="h-3 w-3" />
                                Nouveau camp
                              </button>
                            </div>
                          </div>

                          {campMode === 'existing' ? (
                            <div className="mt-3">
                              <select
                                id="reg-camp-select"
                                value={selectedCampId}
                                onChange={(e) =>
                                  setSelectedCampId(e.target.value)
                                }
                                className="ei-input bg-white px-3.5 py-2.5 text-sm"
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
                              <p className="mt-1.5 text-[11px] text-[#566376]">
                                Vous retrouvez immédiatement les missions déjà
                                commencées par les autres animateurs de ce camp.
                              </p>
                            </div>
                          ) : (
                            <div className="mt-3 space-y-3">
                              <div className="grid grid-cols-2 gap-2.5">
                                <button
                                  type="button"
                                  onClick={() => setNewCampBranch('BC')}
                                  className={`rounded-2xl border px-3.5 py-2.5 text-left transition-all ${
                                    newCampBranch === 'BC'
                                      ? 'border-[#56705b] bg-white shadow-xs ring-2 ring-[#a9c0a6]/45'
                                      : 'border-[#e3e7ee] bg-white/70 hover:bg-white'
                                  }`}
                                >
                                  <span className="font-heading text-xs font-bold text-[#14274e]">
                                    BC · Branche Cadette
                                  </span>
                                  <span className="mt-0.5 block text-[11px] text-[#566376]">
                                    Prochain :{' '}
                                    <strong className="text-[#56705b]">
                                      {getNextCampCode('BC')}
                                    </strong>
                                  </span>
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setNewCampBranch('BM')}
                                  className={`rounded-2xl border px-3.5 py-2.5 text-left transition-all ${
                                    newCampBranch === 'BM'
                                      ? 'border-[#56705b] bg-white shadow-xs ring-2 ring-[#a9c0a6]/45'
                                      : 'border-[#e3e7ee] bg-white/70 hover:bg-white'
                                  }`}
                                >
                                  <span className="font-heading text-xs font-bold text-[#14274e]">
                                    BM · Branche Moyenne
                                  </span>
                                  <span className="mt-0.5 block text-[11px] text-[#566376]">
                                    Prochain :{' '}
                                    <strong className="text-[#56705b]">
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
                                className="ei-input bg-white px-3.5 py-2 text-xs"
                              />

                              <p className="flex items-center gap-2 text-xs font-medium text-[#14274e]">
                                Nom attribué automatiquement :
                                <span className="rounded-full bg-[#e8a33d] px-3 py-0.5 font-heading text-xs font-extrabold text-[#14274e]">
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
                        className="ei-btn ei-btn--sauge w-full py-3 text-sm"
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

      {/* Section « Comment ça marche » douce et arrondie */}
      <section className="pt-12 pb-4">
        <h2 className="ei-section-title text-xl sm:text-2xl">
          Comment fonctionne {APP_CONFIG.APP_NAME} ?
        </h2>

        <div className="mt-7 grid gap-5 md:grid-cols-3">
          <article className="ei-card p-6 sm:p-7">
            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#edf3ec] text-[#56705b]">
              <Users className="h-5 w-5" />
            </div>
            <h3 className="font-heading text-base font-bold text-[#14274e]">
              1. Un dossier partagé par camp
            </h3>
            <p className="mt-2 text-sm text-[#566376]">
              Chaque animateur et Chef de Camp se connecte avec son Passeport EI
              sur le camp (<code>BC 1</code>, <code>BM 1</code>…) : chaque
              modification est sauvegardée pour toute l’équipe.
            </p>
          </article>

          <article className="ei-card p-6 sm:p-7">
            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#fdf4e4] text-[#e8a33d]">
              <Compass className="h-5 w-5" />
            </div>
            <h3 className="font-heading text-base font-bold text-[#14274e]">
              2. Avant & Après le camp avec preuves
            </h3>
            <p className="mt-2 text-sm text-[#566376]">
              Sélectionnez ensemble vos 10 missions (min. 1 par module), puis
              envoyez photos, vidéos ou fichiers depuis le terrain pour faire
              valider votre avancée.
            </p>
          </article>

          <article className="ei-card p-6 sm:p-7">
            <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#14274e]/8 text-[#14274e]">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <h3 className="font-heading text-base font-bold text-[#14274e]">
              3. Classement BC/BM & Label Éco QG
            </h3>
            <p className="mt-2 text-sm text-[#566376]">
              Le QG EEIF valide les preuves et note chaque camp sur 100. Les
              gagnants reçoivent le Label Éco et l’écusson{' '}
              <strong className="text-[#14274e]">Routard 2026</strong>.
            </p>
          </article>
        </div>

        <p className="mt-6 flex items-center gap-2 text-xs text-[#566376]">
          <Leaf className="h-4 w-4 text-[#56705b]" />
          Chaque compte Passeport EI relié au même camp retrouve instantanément
          les sélections, missions personnalisées et preuves de toute l’équipe.
        </p>
      </section>
    </div>
  )
}
