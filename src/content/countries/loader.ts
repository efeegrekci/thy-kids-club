import { validateCountryContent, type CountryContent } from './schema'

// Statik import — offline-first: tüm ülke dosyaları bundle'a gömülü
import rawTR from './tr.json'
import rawBG from './bg.json'
import rawRS from './rs.json'
import rawHU from './hu.json'
import rawAT from './at.json'
import rawDE from './de.json'
import rawFR from './fr.json'

const RAW_COUNTRIES: Record<string, unknown> = {
  TR: rawTR,
  BG: rawBG,
  RS: rawRS,
  HU: rawHU,
  AT: rawAT,
  DE: rawDE,
  FR: rawFR,
}

// Doğrulanmış ülke haritası — uygulama başlarken bir kez oluşturulur
const COUNTRIES: Map<string, CountryContent> = new Map()

for (const [code, raw] of Object.entries(RAW_COUNTRIES)) {
  try {
    COUNTRIES.set(code, validateCountryContent(raw))
  } catch (err) {
    console.error(`[loader] ${code}.json şema hatası:`, err)
  }
}

export function getCountryContent(code: string): CountryContent | undefined {
  return COUNTRIES.get(code.toUpperCase())
}

export function getAllCountries(): CountryContent[] {
  return [...COUNTRIES.values()]
}

export type { CountryContent }
