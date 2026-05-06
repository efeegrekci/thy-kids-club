export interface Airport {
  iata: string
  icao: string
  name: string
  city: string
  country: string
  countryCode: string
  lat: number
  lng: number
}

/**
 * ~30 büyük havaalanı — TR, RU ve Avrupa.
 * RoutePicker dropdown için kaynak veri.
 */
export const AIRPORTS: Airport[] = [
  // Türkiye
  { iata: 'IST', icao: 'LTFM', name: 'İstanbul Havalimanı', city: 'İstanbul', country: 'Türkiye', countryCode: 'TR', lat: 41.2753, lng: 28.7519 },
  { iata: 'SAW', icao: 'LTFJ', name: 'Sabiha Gökçen Havalimanı', city: 'İstanbul', country: 'Türkiye', countryCode: 'TR', lat: 40.8986, lng: 29.3092 },
  { iata: 'AYT', icao: 'LTAI', name: 'Antalya Havalimanı', city: 'Antalya', country: 'Türkiye', countryCode: 'TR', lat: 36.8988, lng: 30.8003 },
  { iata: 'ESB', icao: 'LTAC', name: 'Esenboğa Havalimanı', city: 'Ankara', country: 'Türkiye', countryCode: 'TR', lat: 40.1281, lng: 32.9951 },
  { iata: 'ADB', icao: 'LTBJ', name: 'Adnan Menderes Havalimanı', city: 'İzmir', country: 'Türkiye', countryCode: 'TR', lat: 38.2924, lng: 27.1570 },

  // Rusya
  { iata: 'SVO', icao: 'UUEE', name: 'Şeremetyevo Havalimanı', city: 'Moskova', country: 'Rusya', countryCode: 'RU', lat: 55.9726, lng: 37.4146 },
  { iata: 'DME', icao: 'UUDD', name: 'Domodedovo Havalimanı', city: 'Moskova', country: 'Rusya', countryCode: 'RU', lat: 55.4088, lng: 37.9063 },
  { iata: 'LED', icao: 'ULLI', name: 'Pulkovo Havalimanı', city: 'St. Petersburg', country: 'Rusya', countryCode: 'RU', lat: 59.8003, lng: 30.2625 },

  // Fransa
  { iata: 'CDG', icao: 'LFPG', name: 'Paris Charles de Gaulle', city: 'Paris', country: 'Fransa', countryCode: 'FR', lat: 49.0097, lng: 2.5479 },
  { iata: 'ORY', icao: 'LFPO', name: 'Paris Orly Havalimanı', city: 'Paris', country: 'Fransa', countryCode: 'FR', lat: 48.7233, lng: 2.3794 },
  { iata: 'NCE', icao: 'LFMN', name: 'Nice Côte d\'Azur Havalimanı', city: 'Nice', country: 'Fransa', countryCode: 'FR', lat: 43.6584, lng: 7.2157 },

  // Almanya
  { iata: 'FRA', icao: 'EDDF', name: 'Frankfurt Havalimanı', city: 'Frankfurt', country: 'Almanya', countryCode: 'DE', lat: 50.0379, lng: 8.5622 },
  { iata: 'MUC', icao: 'EDDM', name: 'Münih Havalimanı', city: 'Münih', country: 'Almanya', countryCode: 'DE', lat: 48.3537, lng: 11.7860 },
  { iata: 'BER', icao: 'EDDB', name: 'Berlin Brandenburg Havalimanı', city: 'Berlin', country: 'Almanya', countryCode: 'DE', lat: 52.3667, lng: 13.5033 },

  // İngiltere
  { iata: 'LHR', icao: 'EGLL', name: 'London Heathrow Havalimanı', city: 'Londra', country: 'İngiltere', countryCode: 'GB', lat: 51.4775, lng: -0.4614 },
  { iata: 'LGW', icao: 'EGKK', name: 'London Gatwick Havalimanı', city: 'Londra', country: 'İngiltere', countryCode: 'GB', lat: 51.1537, lng: -0.1821 },
  { iata: 'MAN', icao: 'EGCC', name: 'Manchester Havalimanı', city: 'Manchester', country: 'İngiltere', countryCode: 'GB', lat: 53.3537, lng: -2.2750 },

  // Hollanda
  { iata: 'AMS', icao: 'EHAM', name: 'Amsterdam Schiphol Havalimanı', city: 'Amsterdam', country: 'Hollanda', countryCode: 'NL', lat: 52.3086, lng: 4.7639 },

  // İspanya
  { iata: 'MAD', icao: 'LEMD', name: 'Madrid Barajas Havalimanı', city: 'Madrid', country: 'İspanya', countryCode: 'ES', lat: 40.4719, lng: -3.5626 },
  { iata: 'BCN', icao: 'LEBL', name: 'Barselona El Prat Havalimanı', city: 'Barselona', country: 'İspanya', countryCode: 'ES', lat: 41.2971, lng: 2.0785 },

  // İtalya
  { iata: 'FCO', icao: 'LIRF', name: 'Roma Fiumicino Havalimanı', city: 'Roma', country: 'İtalya', countryCode: 'IT', lat: 41.8003, lng: 12.2389 },
  { iata: 'MXP', icao: 'LIMC', name: 'Milano Malpensa Havalimanı', city: 'Milano', country: 'İtalya', countryCode: 'IT', lat: 45.6306, lng: 8.7281 },

  // Avusturya
  { iata: 'VIE', icao: 'LOWW', name: 'Viyana Havalimanı', city: 'Viyana', country: 'Avusturya', countryCode: 'AT', lat: 48.1103, lng: 16.5697 },

  // İsviçre
  { iata: 'ZRH', icao: 'LSZH', name: 'Zürih Havalimanı', city: 'Zürih', country: 'İsviçre', countryCode: 'CH', lat: 47.4647, lng: 8.5492 },

  // Belçika
  { iata: 'BRU', icao: 'EBBR', name: 'Brüksel Havalimanı', city: 'Brüksel', country: 'Belçika', countryCode: 'BE', lat: 50.9014, lng: 4.4844 },

  // Polonya
  { iata: 'WAW', icao: 'EPWA', name: 'Varşova Chopin Havalimanı', city: 'Varşova', country: 'Polonya', countryCode: 'PL', lat: 52.1657, lng: 20.9671 },

  // Macaristan
  { iata: 'BUD', icao: 'LHBP', name: 'Budapeşte Liszt Ferenc Havalimanı', city: 'Budapeşte', country: 'Macaristan', countryCode: 'HU', lat: 47.4298, lng: 19.2611 },

  // Çek Cumhuriyeti
  { iata: 'PRG', icao: 'LKPR', name: 'Prag Václav Havel Havalimanı', city: 'Prag', country: 'Çek Cumhuriyeti', countryCode: 'CZ', lat: 50.1008, lng: 14.2600 },

  // Yunanistan
  { iata: 'ATH', icao: 'LGAV', name: 'Atina Eleftherios Venizelos Havalimanı', city: 'Atina', country: 'Yunanistan', countryCode: 'GR', lat: 37.9364, lng: 23.9445 },

  // İrlanda
  { iata: 'DUB', icao: 'EIDW', name: 'Dublin Havalimanı', city: 'Dublin', country: 'İrlanda', countryCode: 'IE', lat: 53.4213, lng: -6.2701 },

  // Danimarka
  { iata: 'CPH', icao: 'EKCH', name: 'Kopenhag Kastrup Havalimanı', city: 'Kopenhag', country: 'Danimarka', countryCode: 'DK', lat: 55.6179, lng: 12.6560 },

  // Norveç
  { iata: 'OSL', icao: 'ENGM', name: 'Oslo Gardermoen Havalimanı', city: 'Oslo', country: 'Norveç', countryCode: 'NO', lat: 60.1939, lng: 11.1004 },

  // Finlandiya
  { iata: 'HEL', icao: 'EFHK', name: 'Helsinki Vantaa Havalimanı', city: 'Helsinki', country: 'Finlandiya', countryCode: 'FI', lat: 60.3183, lng: 24.9630 },

  // Portekiz
  { iata: 'LIS', icao: 'LPPT', name: 'Lizbon Havalimanı', city: 'Lizbon', country: 'Portekiz', countryCode: 'PT', lat: 38.7742, lng: -9.1342 },
]

export function findAirport(iata: string): Airport | undefined {
  return AIRPORTS.find(a => a.iata === iata)
}
