import { AnimatePresence, motion } from 'framer-motion'
import { useEffect } from 'react'
import { APP_CONFIG } from './config'
import { AfterCampPage } from './components/AfterCampPage'
import { AmbientBackdrop } from './components/AmbientBackdrop'
import { AuthPage } from './components/AuthPage'
import { BeforeCampHub } from './components/BeforeCampHub'
import { Footer } from './components/Footer'
import { GlobalMissionGauge } from './components/GlobalMissionGauge'
import { Header } from './components/Header'
import { LeaderboardPage } from './components/LeaderboardPage'
import { MissionSelectionPage } from './components/MissionSelectionPage'
import { QgDashboardPage } from './components/QgDashboardPage'
import { RestrictedAccessPage } from './components/RestrictedAccessPage'
import { SupportGuideDrawer } from './components/SupportGuideDrawer'
import { ToastNotification } from './components/ToastNotification'
import { AppProvider } from './context/AppContext'
import { isCampTeamRole, useApp } from './context/appContextDef'

function AppShell() {
  const {
    user,
    camp,
    report,
    activeCdcView,
    activeModuleId,
    showLeaderboard,
  } = useApp()

  useEffect(() => {
    const campPrefix = camp ? `${camp.code} · ` : ''
    document.title = `${campPrefix}${APP_CONFIG.APP_NAME} — ${APP_CONFIG.ORGANIZATION_SHORT}`
  }, [camp])

  const isCampTeam = Boolean(isCampTeamRole(user?.role_scout) && camp)
  const isQg = user?.role_scout === 'QG_ADMIN'
  const isRestricted = Boolean(user && !isCampTeam && !isQg)
  const isBeforeCampPhase =
    isCampTeam && report?.status !== 'VALIDE' && !showLeaderboard

  // Transition de fond immersive lente active uniquement quand un module est ouvert
  const ambientModule =
    isBeforeCampPhase && activeCdcView === 'missions' ? activeModuleId : null

  return (
    <div className="relative flex min-h-screen flex-col">
      <AmbientBackdrop activeModuleId={ambientModule} />
      <Header />

      {/* Jauge globale persistante sur toute la phase « Avant le camp » */}
      {isBeforeCampPhase && <GlobalMissionGauge />}

      <main className="flex-1">
        <AnimatePresence mode="wait">
          {!user && (
            <motion.div
              key="auth-view"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <AuthPage />
            </motion.div>
          )}

          {isRestricted && (
            <motion.div
              key="restricted-view"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <RestrictedAccessPage />
            </motion.div>
          )}

          {(isCampTeam || isQg) && showLeaderboard && (
            <motion.div
              key="leaderboard-view"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <LeaderboardPage />
            </motion.div>
          )}

          {isQg && !showLeaderboard && (
            <motion.div
              key="qg-view"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <QgDashboardPage />
            </motion.div>
          )}

          {isCampTeam && report?.status === 'VALIDE' && !showLeaderboard && (
            <motion.div
              key="after-camp-view"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
            >
              <AfterCampPage />
            </motion.div>
          )}

          {isBeforeCampPhase && activeCdcView === 'hub' && (
            <motion.div
              key="before-camp-hub"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
            >
              <BeforeCampHub />
            </motion.div>
          )}

          {isBeforeCampPhase && activeCdcView === 'missions' && (
            <motion.div
              key="before-camp-missions"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45 }}
            >
              <MissionSelectionPage />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer />
      <SupportGuideDrawer />
      <ToastNotification />
    </div>
  )
}

export default function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  )
}
