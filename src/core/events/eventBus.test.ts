import { describe, it, expect, vi, beforeEach } from 'vitest'
import { eventBus } from './eventBus'
import type { CountryEnteredEvent } from './types'

describe('EventBus', () => {
  beforeEach(() => {
    eventBus.clear()
  })

  it('handler kayıtlı event tipini alır', () => {
    const handler = vi.fn()
    eventBus.on('COUNTRY_ENTERED', handler)

    const event: CountryEnteredEvent = {
      type: 'COUNTRY_ENTERED',
      countryCode: 'FR',
      countryName: 'Fransa',
      timestamp: Date.now(),
    }
    eventBus.emit(event)

    expect(handler).toHaveBeenCalledOnce()
    expect(handler).toHaveBeenCalledWith(event)
  })

  it('farklı event tipi handler tetiklenmez', () => {
    const handler = vi.fn()
    eventBus.on('COUNTRY_ENTERED', handler)

    eventBus.emit({ type: 'COUNTRY_EXITED', countryCode: 'DE', timestamp: Date.now() })

    expect(handler).not.toHaveBeenCalled()
  })

  it('off() ile abonelik iptal edilir', () => {
    const handler = vi.fn()
    const unsubscribe = eventBus.on('COUNTRY_ENTERED', handler)
    unsubscribe()

    eventBus.emit({
      type: 'COUNTRY_ENTERED',
      countryCode: 'FR',
      countryName: 'Fransa',
      timestamp: Date.now(),
    })

    expect(handler).not.toHaveBeenCalled()
  })

  it('birden fazla handler aynı event için çalışır', () => {
    const h1 = vi.fn()
    const h2 = vi.fn()
    eventBus.on('COUNTRY_ENTERED', h1)
    eventBus.on('COUNTRY_ENTERED', h2)

    eventBus.emit({
      type: 'COUNTRY_ENTERED',
      countryCode: 'DE',
      countryName: 'Almanya',
      timestamp: Date.now(),
    })

    expect(h1).toHaveBeenCalledOnce()
    expect(h2).toHaveBeenCalledOnce()
  })

  it('clear() tüm handler\'ları temizler', () => {
    const handler = vi.fn()
    eventBus.on('COUNTRY_ENTERED', handler)
    eventBus.clear()

    eventBus.emit({
      type: 'COUNTRY_ENTERED',
      countryCode: 'FR',
      countryName: 'Fransa',
      timestamp: Date.now(),
    })

    expect(handler).not.toHaveBeenCalled()
  })
})
