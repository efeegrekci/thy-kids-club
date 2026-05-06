import { useTranslation } from 'react-i18next'
import { type AgeGroupKey, AGE_GROUPS } from '@shared/constants'
import styles from './Onboarding.module.css'

interface AgeSelectorProps {
  selected: AgeGroupKey | null
  onChange: (group: AgeGroupKey) => void
}

const AGE_OPTIONS: { key: AgeGroupKey; emoji: string; i18nKey: string }[] = [
  { key: 'YOUNG', emoji: '🐣', i18nKey: 'onboarding.age47' },
  { key: 'MIDDLE', emoji: '🚀', i18nKey: 'onboarding.age811' },
  { key: 'OLDER', emoji: '✈️', i18nKey: 'onboarding.age12plus' },
]

export function AgeSelector({ selected, onChange }: AgeSelectorProps) {
  const { t } = useTranslation()

  return (
    <div className={styles.ageGrid}>
      {AGE_OPTIONS.map(({ key, emoji, i18nKey }) => (
        <button
          key={key}
          className={`${styles.ageCard} ${selected === key ? styles.ageCardSelected : ''}`}
          onClick={() => onChange(key)}
          aria-pressed={selected === key}
          aria-label={`${AGE_GROUPS[key].label} ${t(i18nKey)}`}
        >
          <span className={styles.ageEmoji}>{emoji}</span>
          <span className={styles.ageLabel}>{AGE_GROUPS[key].label}</span>
        </button>
      ))}
    </div>
  )
}
