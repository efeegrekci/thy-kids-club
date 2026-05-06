import { memo } from 'react'
import { useTranslation } from 'react-i18next'
import { useOnboardingStore } from '@features/onboarding/onboardingStore'
import { AgeSelector } from '@features/onboarding/AgeSelector'
import type { AgeGroupKey } from '@shared/constants'
import styles from './SettingsPanel.module.css'

export const SettingsPanel = memo(function SettingsPanel() {
  const { i18n } = useTranslation()
  const setLanguage = useOnboardingStore(s => s.setLanguage)
  const language    = useOnboardingStore(s => s.language)
  const ageGroup    = useOnboardingStore(s => s.ageGroup)
  const setAgeGroup = useOnboardingStore(s => s.setAgeGroup)

  function handleLangChange(lang: 'tr' | 'en') {
    setLanguage(lang)
    i18n.changeLanguage(lang)
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <span className={styles.headerIcon}>⚙️</span>
        <h2 className={styles.headerTitle}>{t('nav.settings')}</h2>
      </div>

      <section className={styles.section}>
        <h3 className={styles.sectionTitle}>🌐 {t('hud.language')}</h3>
        <div className={styles.langRow}>
          <button
            className={`${styles.langBtn} ${language === 'tr' ? styles.langBtnActive : ''}`}
            onClick={() => handleLangChange('tr')}
          >
            🇹🇷 Türkçe
          </button>
          <button
            className={`${styles.langBtn} ${language === 'en' ? styles.langBtnActive : ''}`}
            onClick={() => handleLangChange('en')}
          >
            🇬🇧 English
          </button>
        </div>
      </section>

      <section className={styles.section}>
        <h3 className={styles.sectionTitle}>🎂 {t('hud.ageGroup')}</h3>
        <AgeSelector
          selected={ageGroup}
          onChange={(g: AgeGroupKey) => setAgeGroup(g)}
        />
      </section>
    </div>
  )
})
