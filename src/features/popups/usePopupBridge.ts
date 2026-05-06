import { useCallback, useEffect, useRef, useState } from 'react'
import { eventBus } from '@core/events/eventBus'
import {
  LANDMARKS_BY_ROUTE,
  getRouteLandmarkCount,
  getLandmarkById,
  getRouteOnlyIndex,
  isOffRouteLandmark,
} from '@content/landmarks/landmarkOrder'

export interface VisiblePopup {
  landmarkId: string
  emoji: string
  title: string
  body: string
  /** Rota keşif sayacı (1-based). Rota dışı landmark için 0. */
  current: number
  /** Rota toplam keşif sayısı. */
  total: number
  /** true = uçak proximity ile otomatik açtı; false = kullanıcı tıkladı. */
  isDiscovery: boolean
}

const POPUP_AUTO_CLOSE_MS = 14_000

/**
 * Faz 5 öncesi geçici köprü:
 *  - LANDMARK_PROXIMITY event'i geldiğinde landmark popup'ı açar
 *  - showLandmark(id) ile manuel (tıklama) açma
 *  - Sayaç route-position bazlı: "3 / 6" = rotanın 3. landmark'ı
 *
 * Faz 5'te tam `popupStore` + queue + i18n entegrasyonu yapılınca silinir.
 */
export function usePopupBridge() {
  const [visible, setVisible] = useState<VisiblePopup | null>(null)
  const timeoutRef = useRef<number | null>(null)

  const buildBase = useCallback((landmarkId: string) => {
    const lm = getLandmarkById(landmarkId)
    if (!lm) return null
    return {
      landmarkId: lm.id,
      emoji: lm.emoji,
      title: lm.title,
      body: lm.body,
      current: getRouteOnlyIndex(landmarkId),   // 0 if off-route
      total: getRouteLandmarkCount(),
    }
  }, [])

  /** Uçak proximity tetiklemesi — keşif sayacıyla açılır. */
  const showDiscovery = useCallback((landmarkId: string) => {
    const base = buildBase(landmarkId)
    if (!base) return
    setVisible({ ...base, isDiscovery: true })
    if (timeoutRef.current) window.clearTimeout(timeoutRef.current)
    timeoutRef.current = window.setTimeout(() => setVisible(null), POPUP_AUTO_CLOSE_MS)
  }, [buildBase])

  /** Manuel tıklama — "Keşfet" modunda açılır, sayaç gösterilmez. */
  const showLandmark = useCallback((landmarkId: string) => {
    const base = buildBase(landmarkId)
    if (!base) return
    // Rota landmark'sa discovery sayacı göster, rota dışıysa sade görünüm.
    const isRoute = !isOffRouteLandmark(landmarkId)
    setVisible({ ...base, isDiscovery: isRoute })
    if (timeoutRef.current) window.clearTimeout(timeoutRef.current)
    timeoutRef.current = window.setTimeout(() => setVisible(null), POPUP_AUTO_CLOSE_MS)
  }, [buildBase])

  const close = useCallback(() => {
    setVisible(null)
    if (timeoutRef.current) {
      window.clearTimeout(timeoutRef.current)
      timeoutRef.current = null
    }
  }, [])

  useEffect(() => {
    const offProximity = eventBus.on('LANDMARK_PROXIMITY', evt => {
      showDiscovery(evt.landmarkId)
    })
    return () => {
      offProximity()
      if (timeoutRef.current) window.clearTimeout(timeoutRef.current)
    }
  }, [showDiscovery])

  return {
    visible,
    close,
    showLandmark,
    total: getRouteLandmarkCount(),
    routeOrder: LANDMARKS_BY_ROUTE,
  }
}
