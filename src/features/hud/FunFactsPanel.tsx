import { memo } from 'react'
import { useOnboardingStore } from '@features/onboarding/onboardingStore'
import { getCountryContent } from '@content/countries/loader'
import { AGE_GROUPS } from '@shared/constants'
import type { AgeGroupKey } from '@shared/constants'
import { useCurrentCountry } from './useCurrentCountry'
import styles from './FunFactsPanel.module.css'

/**
 * SideNav "Fun Facts" görünümü.
 * Mevcut ülkeyi eventBus'tan takip eder, yaş grubuna göre filtered fact gösterir.
 */
export const FunFactsPanel = memo(function FunFactsPanel() {
  const countryCode = useCurrentCountry()
  const ageGroup = useOnboardingStore(s => s.ageGroup)
  const country = countryCode ? getCountryContent(countryCode) : undefined

  if (!countryCode || !country) {
    return (
      <div className={styles.panel}>
        <h2 className={styles.title}>⭐ Eğlenceli Bilgiler</h2>
        <div className={styles.empty}>
          <span className={styles.emptyIcon}>🌍</span>
          <p>Uçak bir ülkenin üzerine geldiğinde burada o ülke hakkında eğlenceli bilgiler göreceksin!</p>
        </div>
      </div>
    )
  }

  const facts = filterFactsByAge(country.funFacts, ageGroup)

  return (
    <div className={styles.panel}>
      <h2 className={styles.title}>⭐ Eğlenceli Bilgiler</h2>

      <div className={styles.countryCard}>
        <span className={styles.flag}>{country.flagEmoji}</span>
        <div className={styles.countryInfo}>
          <span className={styles.greeting}>{country.greetingPhrase}</span>
          <span className={styles.capital}>🏛 Başkent: {country.capital}</span>
        </div>
      </div>

      <div className={styles.factsList}>
        {facts.length === 0 ? (
          <p className={styles.noFacts}>Bu yaş grubu için içerik hazırlanıyor…</p>
        ) : (
          facts.map(fact => (
            <div key={fact.id} className={styles.factCard}>
              <p className={styles.factText}>{fact.text}</p>
            </div>
          ))
        )}
      </div>
    </div>
  )
})

function filterFactsByAge(
  facts: { id: string; text: string; minAge: number; maxAge: number }[],
  ageGroup: AgeGroupKey | null
) {
  if (!ageGroup) return facts
  const group = AGE_GROUPS[ageGroup]
  return facts.filter(f => f.maxAge >= group.min && f.minAge <= group.max)
}
