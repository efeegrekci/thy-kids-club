/**
 * Kültürel simgeler — harita üzerinde marker + uçak yaklaşınca popup.
 * Kapsam: Türkiye, Rusya ve Avrupa'nın tamamı.
 *
 * Şehir başına max 2 landmark, koordinatlar kasıtlı yayılmış (cluster engeli).
 * proximityKm: uçak bu mesafeye girince popup tetiklenir.
 */

export interface LandmarkContent {
  id: string
  emoji: string
  countryCode: string
  city: string        // Türkçe şehir adı
  cityEn?: string     // İngilizce şehir adı (yoksa city kullanılır)
  lat: number
  lng: number
  proximityKm: number
  title: string
  body: string
}

export const LANDMARKS: LandmarkContent[] = [

  // ═══════════════════════════════ TÜRKİYE ════════════════════════════════════
  {
    id: 'hagia-sophia',
    emoji: '🕌', countryCode: 'TR', city: 'İstanbul',
    lat: 41.0086, lng: 28.9802, proximityKm: 80,
    title: 'Ayasofya — İstanbul!',
    body: "1500 yıllık Ayasofya! Hem kilise hem cami olarak kullanılmış, devasa kubbesi futbol sahasına bedel. 🌍",
  },
  {
    id: 'galata-tower',
    emoji: '🗼', countryCode: 'TR', city: 'İstanbul',
    lat: 41.0256, lng: 28.9742, proximityKm: 75,
    title: 'Galata Kulesi — İstanbul!',
    body: "700 yıllık bu kuleden hem Avrupa hem Asya görünür! Başka hangi şehirde iki kıtayı bir arada görebilirsin? 🌉",
  },
  {
    id: 'cappadocia',
    emoji: '🌋', countryCode: 'TR', city: 'Kapadokya',
    lat: 38.6431, lng: 34.8289, proximityKm: 150,
    title: 'Kapadokya — Türkiye!',
    body: "Yer altı şehirleri ve peri bacaları! Her sabah onlarca sıcak hava balonu bu vadinin üzerinde süzülür. 🎈",
  },
  {
    id: 'ephesus',
    emoji: '🏛️', countryCode: 'TR', city: 'Efes',
    lat: 37.9395, lng: 27.3408, proximityKm: 200,
    title: 'Efes Antik Kenti — Türkiye!',
    body: "2000 yıllık Roma şehri! Dünyanın en iyi korunmuş antik kentlerinden biri, 250.000 nüfuslu dev bir merkezdi. 🏺",
  },
  {
    id: 'pamukkale',
    emoji: '🏔️', countryCode: 'TR', city: 'Pamukkale',
    lat: 37.9239, lng: 29.1187, proximityKm: 200,
    title: 'Pamukkale — Türkiye!',
    body: "Beyaz travertenleri ve sıcak su teraslarıyla Pamukkale! 'Pamuk Kale' demek — sanki kardan yapılmış basamaklar. ☁️",
  },
  {
    id: 'topkapi',
    emoji: '🏯', countryCode: 'TR', city: 'İstanbul',
    lat: 41.0115, lng: 28.9833, proximityKm: 80,
    title: 'Topkapı Sarayı — İstanbul!',
    body: "400 yıl Osmanlı padişahlarının evi! Hazinetinde paha biçilmez elmas ve altınlar var. 👑",
  },

  // ═══════════════════════════════ RUSYA ══════════════════════════════════════
  {
    id: 'saint-basil',
    emoji: '🕌', countryCode: 'RU', city: 'Moskova',
    lat: 55.7525, lng: 37.6231, proximityKm: 200,
    title: 'Aziz Vasil Katedrali — Moskova!',
    body: "Kızıl Meydan'daki rengarenk soğan kubbeleriyle ünlü katedral! İvan Korkunç 1561'de yaptırdı. 🌈",
  },
  {
    id: 'kremlin',
    emoji: '🏰', countryCode: 'RU', city: 'Moskova',
    lat: 55.7520, lng: 37.6175, proximityKm: 200,
    title: 'Kremlin — Moskova!',
    body: "Rusya'nın kalbi! Dev kırmızı duvarlarla çevrili bu kale içinde saraylar, kiliseler ve cumhurbaşkanlığı var. 🔴",
  },
  {
    id: 'hermitage',
    emoji: '🏛️', countryCode: 'RU', city: 'St. Petersburg',
    lat: 59.9398, lng: 30.3146, proximityKm: 200,
    title: 'Hermitage — St. Petersburg!',
    body: "Dünyanın en büyük müzelerinden biri! 3 milyon eser var içinde — tümünü görmek 11 yıl sürer! 🖼️",
  },
  {
    id: 'church-spilled-blood',
    emoji: '⛪', countryCode: 'RU', city: 'St. Petersburg',
    lat: 59.9401, lng: 30.3287, proximityKm: 200,
    title: 'Dökülen Kan Kilisesi — St. Petersburg!',
    body: "7500 metrekare renkli mozaikle kaplı bu kilise görülmeye değer! İçi dışından da güzel. ✨",
  },

  // ═══════════════════════════════ BULGARİSTAN ════════════════════════════════
  {
    id: 'alexander-nevsky',
    emoji: '⛪', countryCode: 'BG', city: 'Sofya',
    lat: 42.6964, lng: 23.3322, proximityKm: 100,
    title: 'Aleksander Nevski — Sofya!',
    body: "Altın kubbeleri güneşte parlayan dev katedral! İçinde 5000 kişi sığar. Balkanların en büyük kilisesi. ✨",
  },
  {
    id: 'plovdiv-theater',
    emoji: '🏛️', countryCode: 'BG', city: 'Plovdiv',
    lat: 42.1461, lng: 24.7553, proximityKm: 110,
    title: 'Antik Tiyatro — Plovdiv!',
    body: "2000 yıl önce Romalılar tarafından yapılan tiyatro! O zaman tüm roller erkekler tarafından oynanırmış. 🎭",
  },
  {
    id: 'rila-monastery',
    emoji: '🏯', countryCode: 'BG', city: 'Rila',
    lat: 42.1327, lng: 23.3403, proximityKm: 120,
    title: 'Rila Manastırı — Bulgaristan!',
    body: "Rila dağlarında saklı 10. yüzyıl manastırı! Rengarenk freskleri ve altın detaylarıyla göz alıcı. ⛰️",
  },

  // ═══════════════════════════════ SIRBİSTAN ══════════════════════════════════
  {
    id: 'belgrade-fortress',
    emoji: '🏰', countryCode: 'RS', city: 'Belgrad',
    lat: 44.823, lng: 20.451, proximityKm: 90,
    title: 'Belgrad Kalesi — Sırbistan!',
    body: "2300 yıl yaşında! Roma, Osmanlı ve pek çok medeniyet burada hüküm sürdü. 🛡️",
  },

  // ═══════════════════════════════ ROMANYA ════════════════════════════════════
  {
    id: 'bran-castle',
    emoji: '🏰', countryCode: 'RO', city: 'Brașov',
    lat: 45.5147, lng: 25.3672, proximityKm: 150,
    title: 'Bran Kalesi — Romanya!',
    body: "Drakula'nın kalesi olarak bilinen gizemli şato! Transilvanya dağlarında dimdik duruyor. 🧛",
  },
  {
    id: 'bucharest-palace',
    emoji: '🏛️', countryCode: 'RO', city: 'Bükreş',
    lat: 44.4268, lng: 26.0872, proximityKm: 150,
    title: 'Halk Sarayı — Bükreş!',
    body: "Dünyanın en büyük parlamento binası! İçinde 1100 oda var. Yapımında 700 mimar ve 20.000 işçi çalıştı. 🏛️",
  },

  // ═══════════════════════════════ MACARİSTAN ═════════════════════════════════
  {
    id: 'budapest-parliament',
    emoji: '🏛️', countryCode: 'HU', city: 'Budapeşte',
    lat: 47.5072, lng: 19.0463, proximityKm: 100,
    title: 'Parlamento — Budapeşte!',
    body: "Tuna kıyısındaki bu dev bina 691 oda ve 19 km koridor barındırıyor! 🗺️",
  },
  {
    id: 'fishermans-bastion',
    emoji: '🏰', countryCode: 'HU', city: 'Budapeşte',
    lat: 47.5016, lng: 19.0343, proximityKm: 95,
    title: 'Balıkçılar Kalesi — Budapeşte!',
    body: "Beyaz kuleli bu kale tepeden Tuna ve parlamento manzarası sunuyor. 🐟",
  },

  // ═══════════════════════════════ AVUSTURYA ══════════════════════════════════
  {
    id: 'schonbrunn',
    emoji: '🏯', countryCode: 'AT', city: 'Viyana',
    lat: 48.1849, lng: 16.3122, proximityKm: 110,
    title: 'Schönbrunn Sarayı — Viyana!',
    body: "İmparatorların yaz tatil evi, 1441 odası var! 👑",
  },
  {
    id: 'stephansdom',
    emoji: '⛪', countryCode: 'AT', city: 'Viyana',
    lat: 48.2084, lng: 16.3731, proximityKm: 108,
    title: 'Stephansdom — Viyana!',
    body: "Çatısı renkli kiremitlerden yapılmış gotik katedral — kartal görünümü oluşturuyor! 🦅",
  },
  {
    id: 'hallstatt',
    emoji: '🏔️', countryCode: 'AT', city: 'Hallstatt',
    lat: 47.5622, lng: 13.6493, proximityKm: 140,
    title: 'Hallstatt — Avusturya!',
    body: "Göl kenarında dağ eteklerindeki bu küçük köy dünyanın en güzel köylerinden biri sayılıyor! 🏡",
  },

  // ═══════════════════════════════ ÇEK CUMHURİYETİ ═══════════════════════════
  {
    id: 'prague-castle',
    emoji: '🏰', countryCode: 'CZ', city: 'Prag',
    lat: 50.0904, lng: 14.4017, proximityKm: 130,
    title: 'Prag Kalesi — Çek Cumhuriyeti!',
    body: "Dünyanın en büyük antik kalesi! Şehre tepeden bakan bu dev yapı bütün tarihi barındırıyor. 🏰",
  },
  {
    id: 'charles-bridge',
    emoji: '🌉', countryCode: 'CZ', city: 'Prag',
    lat: 50.0865, lng: 14.4114, proximityKm: 130,
    title: 'Karel Köprüsü — Prag!',
    body: "1357'den beri ayakta! 30 aziz heykeli süslüyor ve her biri farklı bir hikaye anlatıyor. 🗿",
  },

  // ═══════════════════════════════ POLONYA ════════════════════════════════════
  {
    id: 'wawel-castle',
    emoji: '🏰', countryCode: 'PL', city: 'Krakow',
    lat: 50.0540, lng: 19.9356, proximityKm: 150,
    title: 'Wawel Kalesi — Polonya!',
    body: "Polonya'nın kalbi! Yüzyıllarca kraliyet merkezi olan bu kale Vistula nehri kenarında yükseliyor. 👑",
  },
  {
    id: 'wieliczka',
    emoji: '⛏️', countryCode: 'PL', city: 'Wieliczka',
    lat: 49.9833, lng: 20.0577, proximityKm: 150,
    title: 'Wieliczka Tuz Madeni — Polonya!',
    body: "700 yıllık tuz madeninin içinde kiliseler, heykeller ve tuz kristali avizeler var! Tamamı tuzdan oyulmuş. 🧂",
  },

  // ═══════════════════════════════ ALMANYA ════════════════════════════════════
  {
    id: 'neuschwanstein',
    emoji: '🏰', countryCode: 'DE', city: 'Bavyera',
    lat: 47.5576, lng: 10.7498, proximityKm: 130,
    title: 'Neuschwanstein — Almanya!',
    body: "Disney şatolarının ilham kaynağı! 1869'da bir kralın hayalleriyle yapılmış. ✨",
  },
  {
    id: 'cologne-cathedral',
    emoji: '⛪', countryCode: 'DE', city: 'Köln',
    lat: 50.9413, lng: 6.9583, proximityKm: 140,
    title: 'Köln Katedrali — Almanya!',
    body: "632 yılda tamamlandı! İkiz kuleler 157 metre yüksekliğiyle gökyüzüne uzanıyor. 🙏",
  },
  {
    id: 'brandenburger-tor',
    emoji: '🏛️', countryCode: 'DE', city: 'Berlin',
    lat: 52.5163, lng: 13.3777, proximityKm: 160,
    title: 'Brandenburg Kapısı — Berlin!',
    body: "Almanların özgürlük sembolü! Yıllarca duvarla bölünmüş şehrin yeniden birleşmesini simgeliyor. 🕊️",
  },
  {
    id: 'heidelberg-castle',
    emoji: '🏰', countryCode: 'DE', city: 'Heidelberg',
    lat: 49.4097, lng: 8.7153, proximityKm: 135,
    title: 'Heidelberg Şatosu — Almanya!',
    body: "1693'te yıldırım çarpan romantik harabe! Bu haliyle daha da güzel görünüyor. ⚡",
  },

  // ═══════════════════════════════ İSVİÇRE ════════════════════════════════════
  {
    id: 'matterhorn',
    emoji: '🏔️', countryCode: 'CH', city: 'Zermatt',
    lat: 45.9763, lng: 7.6585, proximityKm: 180,
    title: 'Matterhorn — İsviçre!',
    body: "4478 metre! Şekli o kadar mükemmel üçgen ki neredeyse çizilmiş gibi. ⛰️",
  },
  {
    id: 'chillon-castle',
    emoji: '🏰', countryCode: 'CH', city: 'Montreux',
    lat: 46.4142, lng: 6.9278, proximityKm: 150,
    title: 'Chillon Şatosu — İsviçre!',
    body: "Cenevre Gölü üzerinde yüzer gibi duran peri masalı şatosu! 1000 yıldır ayakta. 🧙",
  },

  // ═══════════════════════════════ FRANSA ═════════════════════════════════════
  {
    id: 'eiffel-tower',
    emoji: '🗼', countryCode: 'FR', city: 'Paris',
    lat: 48.8584, lng: 2.2945, proximityKm: 90,
    title: 'Eyfel Kulesi — Paris!',
    body: "324 metre yükseklik — yazın 15 cm uzar! Geceleri her saat başı pırıl pırıl parlar. 🌟",
  },
  {
    id: 'louvre',
    emoji: '🏛️', countryCode: 'FR', city: 'Paris',
    lat: 48.8606, lng: 2.3376, proximityKm: 88,
    title: 'Louvre — Paris!',
    body: "35.000 eser! Tümünü 3 saniyede incelsen 100 günden fazla sürer. Mona Lisa burada! 🖼️",
  },
  {
    id: 'versailles',
    emoji: '🏯', countryCode: 'FR', city: 'Versailles',
    lat: 48.8049, lng: 2.1204, proximityKm: 85,
    title: 'Versailles Sarayı — Fransa!',
    body: "XIV. Louis burada 36.000 kişiyle yaşıyordu! Bahçesi o kadar büyük ki golf arabası kiralanıyor. 🌷",
  },
  {
    id: 'mont-saint-michel',
    emoji: '🏰', countryCode: 'FR', city: 'Normandiya',
    lat: 48.6360, lng: -1.5115, proximityKm: 160,
    title: 'Mont Saint-Michel — Fransa!',
    body: "Deniz ortasında ada-manastır! Gelgit suyu bazen adayı çevreler, bazen kara ile bağlar. 🌊",
  },

  // ═══════════════════════════════ İTALYA ═════════════════════════════════════
  {
    id: 'colosseum',
    emoji: '🏛️', countryCode: 'IT', city: 'Roma',
    lat: 41.8902, lng: 12.4922, proximityKm: 220,
    title: 'Kolezyum — Roma!',
    body: "2000 yıl önce 50.000 kişi gladyatör maçları izliyordu! Bugün hâlâ ayakta. 🏟️",
  },
  {
    id: 'leaning-tower',
    emoji: '🗼', countryCode: 'IT', city: 'Pisa',
    lat: 43.7230, lng: 10.3966, proximityKm: 200,
    title: 'Pisa Kulesi — İtalya!',
    body: "800 yıldır eğri duruyor! İnşaat sırasında zemin çöktü, kule yavaş yavaş eğildi. 🤔",
  },
  {
    id: 'venice-canals',
    emoji: '🚢', countryCode: 'IT', city: 'Venedik',
    lat: 45.4408, lng: 12.3155, proximityKm: 200,
    title: 'Venedik — İtalya!',
    body: "Arabaların yasak olduğu şehir! 100'den fazla adacık, 400 köprü ve sayısız kanal. 🛶",
  },

  // ═══════════════════════════════ İSPANYA ════════════════════════════════════
  {
    id: 'sagrada-familia',
    emoji: '⛪', countryCode: 'ES', city: 'Barselona',
    lat: 41.4036, lng: 2.1744, proximityKm: 240,
    title: 'Sagrada Familia — Barselona!',
    body: "1882'de başlandı, hâlâ bitmedi! Gaudi'nin hayali olan bu katedral 2026'da tamamlanacak. 🏗️",
  },
  {
    id: 'alhambra',
    emoji: '🏰', countryCode: 'ES', city: 'Granada',
    lat: 37.1773, lng: -3.5986, proximityKm: 280,
    title: 'Alhambra — İspanya!',
    body: "Endülüs'ten kalma muhteşem saray! İslam mimarisinin Avrupa'daki en güzel örneği. 🌺",
  },

  // ═══════════════════════════════ HOLLANDA ═══════════════════════════════════
  {
    id: 'amsterdam-canals',
    emoji: '🏘️', countryCode: 'NL', city: 'Amsterdam',
    lat: 52.3702, lng: 4.8952, proximityKm: 160,
    title: 'Amsterdam Kanalları — Hollanda!',
    body: "Şehrin yarısı deniz seviyesinin altında! 100 kanal ve eğri duran evler — zemin bataklık. 🚢",
  },
  {
    id: 'windmills-kinderdijk',
    emoji: '🌬️', countryCode: 'NL', city: 'Kinderdijk',
    lat: 51.8830, lng: 4.6417, proximityKm: 170,
    title: 'Yel Değirmenleri — Hollanda!',
    body: "19 yel değirmeni sıra sıra! 300 yıldır çalışıyorlar ve ülkeyi sular altında kalmaktan kurtarıyorlar. 💨",
  },

  // ═══════════════════════════════ BELÇİKA ════════════════════════════════════
  {
    id: 'grand-place',
    emoji: '🏛️', countryCode: 'BE', city: 'Brüksel',
    lat: 50.8467, lng: 4.3525, proximityKm: 155,
    title: 'Grand-Place — Brüksel!',
    body: "Victor Hugo 'dünyanın en güzel meydanı' demiş! Altın yaldızlı loncalar ve Belediye Sarayı çevreler. ✨",
  },

  // ═══════════════════════════════ İNGİLTERE ══════════════════════════════════
  {
    id: 'big-ben',
    emoji: '🕰️', countryCode: 'GB', city: 'Londra',
    lat: 51.5007, lng: -0.1246, proximityKm: 200,
    title: 'Big Ben — Londra!',
    body: "160 yıldır çalan dev saat kulesi! Aslında adı Elizabeth Kulesi — Big Ben sadece çanın adı. 🔔",
  },
  {
    id: 'stonehenge',
    emoji: '🪨', countryCode: 'GB', city: 'Wiltshire',
    lat: 51.1789, lng: -1.8262, proximityKm: 210,
    title: 'Stonehenge — İngiltere!',
    body: "5000 yıllık gizemli taş çemberi! Bu devasa taşları kim nasıl taşıdı? Hâlâ tam bilinmiyor. 🔮",
  },

  // ═══════════════════════════════ PORTEKİZ ═══════════════════════════════════
  {
    id: 'torre-belem',
    emoji: '🏰', countryCode: 'PT', city: 'Lizbon',
    lat: 38.6916, lng: -9.2160, proximityKm: 300,
    title: 'Belém Kulesi — Portekiz!',
    body: "Tagus Nehri ağzındaki bu kule Portekizli denizcileri uğurlamış, karşılamış! Keşifler çağının sembolü. ⛵",
  },

  // ═══════════════════════════════ YUNANİSTAN ═════════════════════════════════
  {
    id: 'acropolis',
    emoji: '🏛️', countryCode: 'GR', city: 'Atina',
    lat: 37.9715, lng: 23.7257, proximityKm: 240,
    title: 'Akropolis — Atina!',
    body: "2500 yıllık! Parthenon tapınağının mimarisi o kadar mükemmel ki sırrını modern mühendisler çözemedi. 🏺",
  },
  {
    id: 'meteora',
    emoji: '🏔️', countryCode: 'GR', city: 'Meteora',
    lat: 39.7217, lng: 21.6306, proximityKm: 220,
    title: 'Meteora — Yunanistan!',
    body: "Devasa kayaların tepesine yapılmış manastırlar! 'Gökte asılı' demek — inanılmaz bir görüntü. ⛰️",
  },

  // ═══════════════════════════════ DANİMARKA ══════════════════════════════════
  {
    id: 'tivoli',
    emoji: '🎡', countryCode: 'DK', city: 'Kopenhag',
    lat: 55.6736, lng: 12.5681, proximityKm: 200,
    title: 'Tivoli — Kopenhag!',
    body: "Dünyanın ikinci en eski lunapark! 1843'ten beri açık. Walt Disney buradan ilham aldı. 🎢",
  },

  // ═══════════════════════════════ İSVEÇ ══════════════════════════════════════
  {
    id: 'gamla-stan',
    emoji: '🏘️', countryCode: 'SE', city: 'Stockholm',
    lat: 59.3250, lng: 18.0700, proximityKm: 200,
    title: 'Gamla Stan — Stockholm!',
    body: "13. yüzyıldan kalma dar sokaklar ve renkli binalar! Stockholm'ün kalbi ve en eski mahallesi. 🏚️",
  },

  // ═══════════════════════════════ FİNLANDİYA ═════════════════════════════════
  {
    id: 'northern-lights',
    emoji: '🌌', countryCode: 'FI', city: 'Lapland',
    lat: 68.9213, lng: 27.1280, proximityKm: 250,
    title: 'Kuzey Işıkları — Finlandiya!',
    body: "Gökyüzü yeşil ve mor renklere büründüğünde dev ışık dansı başlar! Dünyada başka nerede görebilirsin? 💫",
  },

  // ═══════════════════════════════ NORVEÇ ═════════════════════════════════════
  {
    id: 'geiranger-fjord',
    emoji: '🏔️', countryCode: 'NO', city: 'Geiranger',
    lat: 62.1002, lng: 7.2060, proximityKm: 250,
    title: 'Geiranger Fiyordu — Norveç!',
    body: "Dünyanın en güzel fiyordlarından biri! Dik kayalıklar, şelaleler ve turkuaz su — doğanın harikası. 💧",
  },
]
