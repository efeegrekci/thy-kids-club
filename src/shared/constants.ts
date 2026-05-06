// Uçuş rotası sabitleri
export const FLIGHT_ORIGIN = {
  lat: 41.2753,
  lng: 28.7519,
  iata: 'IST',
  name: 'İstanbul',
} as const

export const FLIGHT_DESTINATION = {
  lat: 49.0097,
  lng: 2.5479,
  iata: 'CDG',
  name: 'Paris Charles de Gaulle',
} as const

export const FLIGHT_NUMBER = 'TK500'

// Simülasyon süresi (saniye) — geliştirme: 300s (5 dakika)
export const MOCK_FLIGHT_DURATION_SECONDS = 300

// Uçuş güncellemesi aralığı (ms)
export const FLIGHT_UPDATE_INTERVAL_MS = 1000

// Yaş grupları
export const AGE_GROUPS = {
  YOUNG: { label: '4-7', min: 4, max: 7 },
  MIDDLE: { label: '8-11', min: 8, max: 11 },
  OLDER: { label: '12+', min: 12, max: 99 },
} as const

export type AgeGroupKey = keyof typeof AGE_GROUPS

// Desteklenen diller
export const SUPPORTED_LANGUAGES = ['tr', 'en'] as const
export type SupportedLanguage = (typeof SUPPORTED_LANGUAGES)[number]

// localStorage anahtarları
export const STORAGE_KEYS = {
  AGE_GROUP: 'thy-kids:ageGroup',
  LANGUAGE: 'thy-kids:language',
  ONBOARDING_DONE: 'thy-kids:onboardingDone',
  ROUTE: 'thy-kids:route',
} as const

// Dokunma alanı minimum boyutu (px)
export const MIN_TOUCH_TARGET = 60

// Harita varsayılan zoom seviyesi
export const MAP_DEFAULT_ZOOM = 4.5

// Quiz başına puan
export const QUIZ_POINTS_PER_CORRECT = 25

// Tetikleyici cooldown süresi (ms)
export const TRIGGER_COOLDOWN_MS = 30_000
