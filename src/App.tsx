import { memo, useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { useOnboardingStore } from '@features/onboarding/onboardingStore'
import { OnboardingScreen } from '@features/onboarding/OnboardingScreen'
import { useFlightSimulation } from '@core/flight/useFlightSimulation'
import { useFlightStore } from '@core/flight/flightStore'
import { useRouteStore } from '@core/flight/routeStore'
import { useTriggerEngine } from '@core/triggers/triggerService'
import { useTriggerLogger } from '@core/triggers/useTriggerLogger'
import { useUIStore } from '@shared/uiStore'
import { useSettingsStore } from '@shared/settingsStore'
import { MapView } from '@features/map/MapView'
import { TopBar } from '@features/hud/TopBar'
import { SideNav } from '@features/hud/SideNav'
import { BottomBar } from '@features/hud/BottomBar'
import { FlightInfoPanel } from '@features/hud/FlightInfoPanel'
import { FunFactsPanel } from '@features/hud/FunFactsPanel'
import { GamesPanel } from '@features/hud/GamesPanel'
import { PassportView } from '@features/passport/PassportView'
import { SettingsPanel } from '@features/settings/SettingsPanel'
import { CountryPopup } from '@features/popups/CountryPopup'
import { usePopupBridge } from '@features/popups/usePopupBridge'
import { FlightDebugPanel } from '@features/hud/FlightDebugPanel'
import { FlightCompletionCard } from '@features/completion/FlightCompletionCard'
import { usePassportBridge } from '@features/passport/usePassportBridge'
import styles from './App.module.css'

function App() {
  const isDone = useOnboardingStore(s => s.isDone)
  if (!isDone) return <OnboardingScreen />
  return <FlightShell />
}

const FlightShell = memo(function FlightShell() {
  const { i18n } = useTranslation()

  // i18n dili onboarding seçimiyle senkronize et
  const language = useOnboardingStore(s => s.language)
  useEffect(() => {
    i18n.changeLanguage(language)
  }, [language, i18n])

  // Erişilebilirlik ayarları — root div'e attr yazılır, CSS bunu yakalar
  const reduceMotion = useSettingsStore(s => s.reduceMotion)
  const highContrast = useSettingsStore(s => s.highContrast)

  useFlightSimulation()
  useTriggerEngine()
  useTriggerLogger()
  usePassportBridge()
  const popup = usePopupBridge()
  const [debugVisible, setDebugVisible] = useState(false)
  const [completionDismissed, setCompletionDismissed] = useState(false)
  const routeKey = useRouteStore(s => s.routeKey)
  useEffect(() => { setCompletionDismissed(false) }, [routeKey])
  const activeView  = useUIStore(s => s.activeView)
  const setActiveView = useUIStore(s => s.setActiveView)

  // Şehir/landmark tıklaması: önce harita sekmesine geç, sonra popup'ı aç
  const handleLandmarkClick = useCallback((id: string) => {
    setActiveView('map')
    popup.showLandmark(id)
  }, [popup, setActiveView])
  const flightProgress = useFlightStore(s => s.state.progress)
  const showCompletion = flightProgress >= 1 && !completionDismissed

  const sidePanelContent: Partial<Record<typeof activeView, React.ReactNode>> = {
    flightInfo: <FlightInfoPanel />,
    funFacts:   <FunFactsPanel />,
    games:      <GamesPanel />,
    passport:   <PassportView />,
    settings:   <SettingsPanel />,
  }

  const panelNode = sidePanelContent[activeView] ?? null

  return (
    <div
      className={styles.shell}
      data-reduce-motion={reduceMotion ? 'true' : undefined}
      data-high-contrast={highContrast ? 'true' : undefined}
    >
      <TopBar />

      <main className={styles.main}>
        <MapView key={routeKey} onLandmarkClick={handleLandmarkClick} />

        {/* Yan panel — map aktifken gizli, diğer view'larda soldan kayar */}
        <AnimatePresence>
          {panelNode && (
            <motion.div
              key={activeView}
              className={styles.sidePanel}
              initial={{ x: -320, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -320, opacity: 0 }}
              transition={{ type: 'spring', damping: 26, stiffness: 300 }}
            >
              {panelNode}
            </motion.div>
          )}
        </AnimatePresence>

        <CountryPopup
          visible={popup.visible !== null}
          emoji={popup.visible?.emoji ?? '✈️'}
          title={popup.visible?.title ?? ''}
          body={popup.visible?.body ?? ''}
          current={popup.visible?.current ?? 0}
          total={popup.visible?.total ?? 0}
          isDiscovery={popup.visible?.isDiscovery ?? false}
          onClose={popup.close}
        />

        <SideNav />
      </main>

      <BottomBar />

      <AnimatePresence>
        {showCompletion && (
          <FlightCompletionCard onClose={() => setCompletionDismissed(true)} />
        )}
      </AnimatePresence>

      {import.meta.env.DEV && (
        <>
          <button
            className={styles.debugToggle}
            onClick={() => setDebugVisible(v => !v)}
            aria-label="Debug panelini aç/kapat"
            title="Debug"
          >
            🛠
          </button>
          {debugVisible && (
            <div className={styles.debugOverlay}>
              <FlightDebugPanel />
            </div>
          )}
        </>
      )}
    </div>
  )
})

export default App
