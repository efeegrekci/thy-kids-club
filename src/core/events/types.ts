// Tüm uygulama event'lerinin union tipi
export type AppEvent =
  | CountryEnteredEvent
  | CountryExitedEvent
  | LandmarkProximityEvent
  | DistanceMilestoneEvent
  | FlightProgressEvent
  | QuizTriggeredEvent
  | QuizCompletedEvent
  | BadgeEarnedEvent
  | PopupRequestedEvent
  | PopupClosedEvent

export type AppEventType = AppEvent['type']

// ─── Uçuş olayları ───────────────────────────────────────────────────────────

export interface CountryEnteredEvent {
  type: 'COUNTRY_ENTERED'
  countryCode: string
  countryName: string
  timestamp: number
}

export interface CountryExitedEvent {
  type: 'COUNTRY_EXITED'
  countryCode: string
  timestamp: number
}

export interface LandmarkProximityEvent {
  type: 'LANDMARK_PROXIMITY'
  landmarkId: string
  distanceKm: number
  timestamp: number
}

export interface DistanceMilestoneEvent {
  type: 'DISTANCE_MILESTONE'
  distanceKm: number
  timestamp: number
}

export interface FlightProgressEvent {
  type: 'FLIGHT_PROGRESS'
  progress: number // 0-1
  timestamp: number
}

// ─── Oyun olayları ────────────────────────────────────────────────────────────

export interface QuizTriggeredEvent {
  type: 'QUIZ_TRIGGERED'
  countryCode?: string
  source: 'auto' | 'manual'
  timestamp: number
}

export interface QuizCompletedEvent {
  type: 'QUIZ_COMPLETED'
  correct: boolean
  pointsEarned: number
  timestamp: number
}

// ─── Rozet olayları ───────────────────────────────────────────────────────────

export interface BadgeEarnedEvent {
  type: 'BADGE_EARNED'
  badgeId: string
  timestamp: number
}

// ─── Popup olayları ───────────────────────────────────────────────────────────

export interface PopupRequestedEvent {
  type: 'POPUP_REQUESTED'
  popupId: string
  countryCode?: string
  timestamp: number
}

export interface PopupClosedEvent {
  type: 'POPUP_CLOSED'
  popupId: string
  timestamp: number
}
