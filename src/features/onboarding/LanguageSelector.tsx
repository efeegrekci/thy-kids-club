import type { SupportedLanguage } from '@shared/constants'
import styles from './Onboarding.module.css'

interface LanguageSelectorProps {
  selected: SupportedLanguage
  onChange: (lang: SupportedLanguage) => void
}

const LANGUAGES: { code: SupportedLanguage; label: string; flag: string }[] = [
  { code: 'tr', label: 'Türkçe', flag: '🇹🇷' },
  { code: 'en', label: 'English', flag: '🇬🇧' },
]

export function LanguageSelector({ selected, onChange }: LanguageSelectorProps) {
  return (
    <div className={styles.langGrid}>
      {LANGUAGES.map(({ code, label, flag }) => (
        <button
          key={code}
          className={`${styles.langCard} ${selected === code ? styles.langCardSelected : ''}`}
          onClick={() => onChange(code)}
          aria-pressed={selected === code}
          lang={code}
        >
          <span className={styles.langFlag}>{flag}</span>
          <span className={styles.langLabel}>{label}</span>
        </button>
      ))}
    </div>
  )
}
