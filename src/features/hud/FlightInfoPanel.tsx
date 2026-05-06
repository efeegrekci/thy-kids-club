import { memo } from 'react'
import { useFlightStore } from '@core/flight/flightStore'
import { useRouteStore } from '@core/flight/routeStore'
import styles from './FlightInfoPanel.module.css'

export const FlightInfoPanel = memo(function FlightInfoPanel() {
  const state = useFlightStore(s => s.state)
  const origin = useRouteStore(s => s.origin)
  const destination = useRouteStore(s => s.destination)

  const altitudeM = Math.round(state.altitudeFt * 0.3048)
  const speedKmh = Math.round(state.speedKnots * 1.852)

  const hours = Math.floor(state.timeRemainingSeconds / 3600)
  const minutes = Math.floor((state.timeRemainingSeconds % 3600) / 60)
  const timeText = hours > 0 ? `${hours} saat ${minutes} dakika` : `${minutes} dakika`

  const altitudeHouses = Math.round(altitudeM / 3)
  const distTraveled = Math.round(state.distanceTraveledKm)
  const distRemaining = Math.round(state.distanceRemainingKm)

  function timeSub() {
    if (hours > 2) return 'Biraz sabır, kahraman! 🦁'
    if (hours >= 1) return 'Az kaldı, neredeyse geldik! 🎉'
    if (minutes > 20) return 'Film izlemek için yeter! 🎬'
    if (minutes > 5) return 'Bir şeyler atıştıralım mı? 🍪'
    return 'Neredeyse indik! 🛬'
  }

  function distRemainingFun() {
    if (distRemaining > 2000) return 'Daha çooook var ama eğlenceli! 😄'
    if (distRemaining > 1000) return 'Bir ülkenin boyutu kadar! 🌍'
    if (distRemaining > 500) return 'Türkiye\'nin yarısı kadar kaldı! 🗺️'
    if (distRemaining > 200) return 'Motorlara tam gaz! 🚀'
    return 'Neredeyse geldik! 🎯'
  }

  function distTraveledFun() {
    if (distTraveled < 100) return 'Daha yeni kalktık! 🐣'
    if (distTraveled < 500) return 'Arabadan çok daha hızlı! 🚗💨'
    if (distTraveled < 1500) return 'Türkiye\'yi geçtik bile! 🇹🇷'
    if (distTraveled < 2500) return 'Çok uzaklara gittik! 🌟'
    return 'Neredeyse dünyayı döndük! 🌐'
  }

  return (
    <div className={styles.panel}>
      <h2 className={styles.title}>✈️ Uçuş Bilgisi</h2>

      {/* Rota kartı */}
      <div className={styles.routeCard}>
        <div className={styles.routeCity}>{origin.city}</div>
        <div className={styles.routeArrow}>✈️</div>
        <div className={styles.routeCity}>{destination.city}</div>
      </div>

      {/* Stat kartları */}
      <div className={styles.cards}>
        <Card
          emoji="⏰"
          question="Ne zaman varırız?"
          value={timeText}
          sub={timeSub()}
          color="#fff3e0"
          accent="#f97316"
        />
        <Card
          emoji="📏"
          question="Daha ne kadar yolumuz var?"
          value={`${distRemaining.toLocaleString('tr-TR')} km`}
          sub={distRemainingFun()}
          color="#fce4ec"
          accent="#e91e63"
        />
        <Card
          emoji="🏃"
          question="Bu kadar uçtuk!"
          value={`${distTraveled.toLocaleString('tr-TR')} km`}
          sub={distTraveledFun()}
          color="#e8f5e9"
          accent="#4caf50"
        />
        <Card
          emoji="🌤️"
          question="Ne kadar yüksekteyiz?"
          value={`${altitudeM.toLocaleString('tr-TR')} m`}
          sub={altitudeM > 0 ? `${altitudeHouses} ev üst üste! 🏠` : 'Henüz kalkmadık'}
          color="#e3f2fd"
          accent="#2196f3"
        />
        <Card
          emoji="💨"
          question="Uçağımız ne kadar hızlı?"
          value={`${speedKmh.toLocaleString('tr-TR')} km/s`}
          sub={speedKmh > 800 ? 'Işık hızına yaklaşıyoruz! 🌠' : speedKmh > 600 ? 'Şimşek gibi! ⚡' : speedKmh > 0 ? 'Rüzgar gibi esiyoruz! 🌬️' : 'Henüz hareket yok'}
          color="#f3e5f5"
          accent="#9c27b0"
        />
      </div>
    </div>
  )
})

interface CardProps {
  emoji: string
  question: string
  value: string
  sub: string
  color: string
  accent: string
}

function Card({ emoji, question, value, sub, color, accent }: CardProps) {
  return (
    <div className={styles.card} style={{ background: color }}>
      <div className={styles.cardEmoji}>{emoji}</div>
      <div className={styles.cardQuestion}>{question}</div>
      <div className={styles.cardValue} style={{ color: accent }}>{value}</div>
      <div className={styles.cardSub}>{sub}</div>
    </div>
  )
}
