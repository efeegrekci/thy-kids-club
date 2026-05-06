import type { Trigger } from './types'
import type { FlightState } from '@core/flight/types'
import { eventBus } from '@core/events/eventBus'

interface TriggerRecord {
  trigger: Trigger
  lastFiredAt: number | null
}

/**
 * Tetikleyici motoru:
 *  - Trigger'ları kaydeder
 *  - Her flight state güncellemesinde hepsini değerlendirir
 *  - Cooldown'u geçmiş eşleşmeleri eventBus'a yayar
 *
 * Cooldown: Polygon kenarlarında uçak titrek konum güncellemeleri yüzünden
 * giriş/çıkış'ı hızla tekrarlayabilir. Cooldown bu "chatter"ı engeller.
 */
export class TriggerEngine {
  private records = new Map<string, TriggerRecord>()

  register(trigger: Trigger): () => void {
    if (this.records.has(trigger.id)) {
      throw new Error(`[TriggerEngine] Duplicate trigger id: ${trigger.id}`)
    }
    this.records.set(trigger.id, { trigger, lastFiredAt: null })
    return () => this.unregister(trigger.id)
  }

  unregister(id: string): void {
    this.records.delete(id)
  }

  evaluate(state: FlightState): void {
    const now = Date.now()
    for (const record of this.records.values()) {
      const event = record.trigger.evaluate(state)
      if (!event) continue

      if (
        record.lastFiredAt !== null &&
        record.trigger.cooldownMs > 0 &&
        now - record.lastFiredAt < record.trigger.cooldownMs
      ) {
        continue
      }

      record.lastFiredAt = now
      eventBus.emit(event)
    }
  }

  clear(): void {
    this.records.clear()
  }

  size(): number {
    return this.records.size
  }
}

export const triggerEngine = new TriggerEngine()
