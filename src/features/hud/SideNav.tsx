import { memo } from 'react'
import { useTranslation } from 'react-i18next'
import { useUIStore, type ActiveView } from '@shared/uiStore'
import styles from './SideNav.module.css'

interface NavItem {
  id: ActiveView
  i18nKey: string
  icon: string
}

const NAV_ITEMS: NavItem[] = [
  { id: 'map',        i18nKey: 'nav.map',        icon: '🗺️' },
  { id: 'flightInfo', i18nKey: 'nav.flightInfo',  icon: '✈️' },
  { id: 'funFacts',   i18nKey: 'nav.funFacts',    icon: '⭐' },
  { id: 'games',      i18nKey: 'nav.games',       icon: '🎮' },
  { id: 'passport',   i18nKey: 'nav.profile',     icon: '🛂' },
  { id: 'settings',   i18nKey: 'nav.settings',    icon: '⚙️' },
]

export const SideNav = memo(function SideNav() {
  const { t } = useTranslation()
  const activeView = useUIStore(s => s.activeView)
  const setActiveView = useUIStore(s => s.setActiveView)

  function handleClick(id: ActiveView) {
    // Aynı sekmeye tıklanınca haritaya dön
    setActiveView(activeView === id ? 'map' : id)
  }

  return (
    <nav className={styles.sideNav} aria-label="Ana navigasyon">
      <div className={styles.navCard}>
        {NAV_ITEMS.map(item => (
          <button
            key={item.id}
            className={`${styles.navBtn} ${activeView === item.id ? styles.navBtnActive : ''}`}
            onClick={() => handleClick(item.id)}
            aria-current={activeView === item.id ? 'page' : undefined}
          >
            <span className={styles.navIcon}>{item.icon}</span>
            <span className={styles.navLabel}>{t(item.i18nKey)}</span>
          </button>
        ))}
      </div>
    </nav>
  )
})
