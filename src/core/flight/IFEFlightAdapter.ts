import type { FlightDataSource, FlightState } from './types'

/**
 * Prodüksiyon adapter'ı: THY uçak içi sistem API'sinden gerçek uçuş verisini çeker.
 *
 * ⚠️  STUB — gerçek API kontratı netleşmedi.
 *
 * Beklenen entegrasyon (varsayım):
 *   - IFE platformu (Panasonic eX / Thales AVANT) bir global JS objesi expose eder
 *     (örn. `window.PIES.getFlightData()` veya benzeri)
 *   - Ya da WebSocket ile push abonelik mevcut olabilir
 *
 * Adapter pattern sayesinde uygulama kodu değişmez; sadece bu sınıfın iç implementasyonu
 * gerçek API geldiğinde yazılır. MockFlightAdapter aynı interface'i sağlar.
 */
export class IFEFlightAdapter implements FlightDataSource {
  subscribe(_callback: (state: FlightState) => void): () => void {
    // TODO: gerçek IFE event source'una abone ol
    console.warn('[IFEFlightAdapter] henüz implement edilmedi — MockFlightAdapter kullan')
    return () => {}
  }

  start(): void {
    // TODO: IFE veri akışını başlat
  }

  stop(): void {
    // TODO: IFE veri akışını durdur
  }

  setSpeedMultiplier(_multiplier: number): void {
    // Gerçek uçuş için hız çarpanı yok — no-op
  }
}
