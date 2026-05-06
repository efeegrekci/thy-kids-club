import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { useOnboardingStore } from './onboardingStore'
import { AgeSelector } from './AgeSelector'
import { LanguageSelector } from './LanguageSelector'
import type { AgeGroupKey, SupportedLanguage } from '@shared/constants'
import styles from './Onboarding.module.css'

export function OnboardingScreen() {
  const { t, i18n } = useTranslation()
  const { ageGroup, language, setAgeGroup, setLanguage, complete, reset } = useOnboardingStore()

  function handleLanguageChange(lang: SupportedLanguage) {
    setLanguage(lang)
    i18n.changeLanguage(lang)
  }

  function handleStart() {
    if (!ageGroup) return
    complete()
  }

  return (
    <div className={styles.container}>
      <motion.div
        className={styles.card}
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        <div className={styles.logo}>✈️</div>
        <h1 className={styles.title}>{t('onboarding.welcome')}</h1>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>{t('onboarding.selectLanguage')}</h2>
          <LanguageSelector selected={language} onChange={handleLanguageChange} />
        </section>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>{t('onboarding.selectAge')}</h2>
          <AgeSelector selected={ageGroup} onChange={(g: AgeGroupKey) => setAgeGroup(g)} />
        </section>

        <motion.button
          className={styles.startButton}
          onClick={handleStart}
          disabled={!ageGroup}
          whileHover={ageGroup ? { scale: 1.05 } : {}}
          whileTap={ageGroup ? { scale: 0.97 } : {}}
        >
          {t('onboarding.start')}
        </motion.button>

        <button className={styles.resetButton} onClick={reset}>
          {t('onboarding.reset')}
        </button>
      </motion.div>
    </div>
  )
}
