import SVG_MOSQUE from '~icons/fluent-emoji/mosque?raw'
import SVG_CLASSICAL from '~icons/fluent-emoji/classical-building?raw'
import SVG_CASTLE from '~icons/fluent-emoji/castle?raw'
import SVG_PALACE from '~icons/fluent-emoji/japanese-castle?raw'
import SVG_TOWER from '~icons/fluent-emoji/tokyo-tower?raw'
import SVG_CHURCH from '~icons/fluent-emoji/church?raw'
import SVG_MOUNTAIN from '~icons/fluent-emoji/snow-capped-mountain?raw'
import SVG_PEAK from '~icons/fluent-emoji/mountain?raw'
import SVG_BRIDGE from '~icons/fluent-emoji/bridge-at-night?raw'
import SVG_FERRIS from '~icons/fluent-emoji/ferris-wheel?raw'

export const LANDMARK_SVGS: Record<string, string> = {
  // Türkiye
  'hagia-sophia':      SVG_MOSQUE,
  'galata-tower':      SVG_TOWER,
  'topkapi':           SVG_PALACE,
  'cappadocia':        SVG_PEAK,
  'ephesus':           SVG_CLASSICAL,
  'pamukkale':         SVG_MOUNTAIN,

  // Rusya
  'saint-basil':       SVG_MOSQUE,
  'kremlin':           SVG_CASTLE,
  'hermitage':         SVG_CLASSICAL,
  'church-spilled-blood': SVG_CHURCH,

  // Bulgaristan
  'alexander-nevsky':  SVG_CHURCH,
  'plovdiv-theater':   SVG_CLASSICAL,
  'rila-monastery':    SVG_PALACE,

  // Sırbistan
  'belgrade-fortress': SVG_CASTLE,

  // Romanya
  'bran-castle':       SVG_CASTLE,
  'bucharest-palace':  SVG_CLASSICAL,

  // Macaristan
  'budapest-parliament': SVG_CLASSICAL,
  'fishermans-bastion':  SVG_CASTLE,

  // Avusturya
  'schonbrunn':        SVG_PALACE,
  'stephansdom':       SVG_CHURCH,
  'hallstatt':         SVG_MOUNTAIN,

  // Çek Cumhuriyeti
  'prague-castle':     SVG_CASTLE,
  'charles-bridge':    SVG_BRIDGE,

  // Polonya
  'wawel-castle':      SVG_CASTLE,
  'wieliczka':         SVG_CLASSICAL,

  // Almanya
  'neuschwanstein':    SVG_CASTLE,
  'cologne-cathedral': SVG_CHURCH,
  'brandenburger-tor': SVG_CLASSICAL,
  'heidelberg-castle': SVG_CASTLE,

  // İsviçre
  'matterhorn':        SVG_MOUNTAIN,
  'chillon-castle':    SVG_CASTLE,

  // Fransa
  'eiffel-tower':      SVG_TOWER,
  'louvre':            SVG_CLASSICAL,
  'versailles':        SVG_PALACE,
  'mont-saint-michel': SVG_CASTLE,

  // İtalya
  'colosseum':         SVG_CLASSICAL,
  'leaning-tower':     SVG_TOWER,
  'venice-canals':     SVG_BRIDGE,

  // İspanya
  'sagrada-familia':   SVG_CHURCH,
  'alhambra':          SVG_CASTLE,

  // Hollanda
  'amsterdam-canals':  SVG_BRIDGE,
  'windmills-kinderdijk': SVG_CLASSICAL,

  // Belçika
  'grand-place':       SVG_CLASSICAL,

  // İngiltere
  'big-ben':           SVG_TOWER,
  'stonehenge':        SVG_PEAK,

  // Portekiz
  'torre-belem':       SVG_CASTLE,

  // Yunanistan
  'acropolis':         SVG_CLASSICAL,
  'meteora':           SVG_PEAK,

  // Danimarka
  'tivoli':            SVG_FERRIS,

  // İsveç
  'gamla-stan':        SVG_CASTLE,

  // Finlandiya
  'northern-lights':   SVG_MOUNTAIN,

  // Norveç
  'geiranger-fjord':   SVG_MOUNTAIN,
}
