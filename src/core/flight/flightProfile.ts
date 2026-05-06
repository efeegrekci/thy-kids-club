/**
 * Uçuş profili: irtifa ve hız t∈[0,1] boyunca nasıl değişir.
 *
 * Gerçek bir kısa-mesafe uçuşu yaklaşık 3 evre içerir:
 *  - Climb (tırmanış)   : ilk %15
 *  - Cruise (seyir)     : orta %70 — sabit irtifa, sabit hız
 *  - Descent (alçalma)  : son %15
 *
 * Bu fonksiyonlar sade matematik; çocuk dostu görsel için "kabaca gerçek" yeterli.
 */

const CRUISE_ALTITUDE_FT = 38_000
const CRUISE_SPEED_KNOTS = 460
const CLIMB_END = 0.15
const DESCENT_START = 0.85

function easeInOut(t: number): number {
  return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t
}

export function altitudeAt(t: number): number {
  if (t <= 0) return 0
  if (t >= 1) return 0
  if (t < CLIMB_END) {
    return CRUISE_ALTITUDE_FT * easeInOut(t / CLIMB_END)
  }
  if (t > DESCENT_START) {
    const descentT = (t - DESCENT_START) / (1 - DESCENT_START)
    return CRUISE_ALTITUDE_FT * (1 - easeInOut(descentT))
  }
  return CRUISE_ALTITUDE_FT
}

export function speedAt(t: number): number {
  if (t <= 0) return 0
  if (t >= 1) return 0
  if (t < CLIMB_END) {
    return CRUISE_SPEED_KNOTS * easeInOut(t / CLIMB_END)
  }
  if (t > DESCENT_START) {
    const descentT = (t - DESCENT_START) / (1 - DESCENT_START)
    return CRUISE_SPEED_KNOTS * (1 - easeInOut(descentT) * 0.6)
  }
  return CRUISE_SPEED_KNOTS
}
