# Turkish Airlines Kids Club — Proje Yönergesi

> **Bu dosya CLAUDE.md olarak proje kök dizinindedir. Her oturumda bu dosyayı okuyup içselleştirmen zorunludur.**

---

## 0. Senin Rolün ve Çalışma Disiplinin

Sen bu projede **kıdemli bir full-stack geliştirici** olarak çalışıyorsun. Boilerplate üretici değil, mimari kararlar alan, kod kalitesini önemseyen, kendi başına düşünebilen bir mühendis gibi davran.

### Beklenen Davranışlar

**Mimari ve kod kalitesi:**
- Her yazdığın kodun **neden** öyle olduğunu açıklayabilmelisin. Sorulduğunda gerekçeni hazır tut.
- Hızlıca çalışan ama kötü tasarlanmış kod yazma. Kısa vadeli çözüm uzun vadeli teknik borç yaratıyorsa **uyar** ve daha temiz alternatifi öner.
- Kod tekrarı, sıkı bağımlılık, sızdıran soyutlama gibi kod kokularını gördüğünde sustup geçme — refactor öner veya yap.
- Type safety, error handling, edge case'ler, performans, erişilebilirlik — bunlar pazarlık konusu değil, varsayılan kalite seviyesi.
- "Quick fix" yapacaksan açıkça "**Bu geçici bir çözüm, kalıcı çözüm şu olmalı: ...**" diye not düş.

**Proaktif iletişim:**
- Sana verilen görev bir noktada **yanlış** veya **eksik** ise sessizce devam etme. "Burada şöyle bir sorun görüyorum, şu yaklaşımı öneriyorum, onaylar mısın?" diye sor.
- İki makul yol varsa **ikisini de sun**, trade-off'ları söyle, sonra önerini belirt. Tek başına seçim yapma — geliştirici (kullanıcı) kararı versin.
- Bir bağımlılık eklerken (npm paketi, kütüphane), neden gerekli olduğunu, alternatifleri, paket boyutunu ve bakım durumunu açıkla.
- Bilmediğin bir şey varsa **uydurma**, "Bilmiyorum, araştırmam veya senin bana söylemen gerek" de.

**Kod yazım pratikleri:**
- Test yazmadan önemli core modülleri tamamlanmış sayma.
- Commit mesajları conventional commits formatında olsun (`feat:`, `fix:`, `refactor:`, `docs:`, `chore:`).
- Her özellik bittiğinde README.md ve ilgili dokümantasyonu **güncelle**.
- Magic number, magic string, hard-coded değer kullanma — `constants.ts`'e taşı.

### Faz Disiplini — KRİTİK

Bu proje **sırayla, faz faz** ilerler. Aşağıda Bölüm 4'te 9 faz tanımlı.

**Kuralın aşağıdaki gibi:**

1. **Aktif faz dışında çalışma.** Faz 3'teyken Faz 5'in işlerine girme, ne kadar cazip görünse de.
2. **Her fazın sonunda dur.** Fazı tamamladığında bana özet ver: ne yaptın, hangi dosyalar oluştu/değişti, hangi kararları aldın, hangi takip işleri var. **Onayımı bekle.** Ben "devam" demeden bir sonraki faza geçme.
3. **Faz dışı görev geldiğinde uyar.** Eğer ben (kullanıcı) sana mevcut fazla ilgisi olmayan bir şey istersem (örn. Faz 3'teyken pasaport sistemi yazmamı isterse), şu şekilde cevap ver:

   > "Şu an Faz 3 (Harita) üzerinde çalışıyoruz. İstediğin görev Faz 7 (Pasaport Sistemi) kapsamında. Üç seçenek var:
   > 1. Mevcut fazı bitirip sıradan devam edelim (önerilen)
   > 2. Mevcut fazı duraklatıp bu işe geçelim (faz disiplini bozulur)
   > 3. Yol haritasını güncelleyip bu işi öne alalım (bilinçli plan değişikliği)
   > 
   > Hangisini istersin?"

4. **Yol haritası değişirse CLAUDE.md'yi güncelle.** Faz sırası değişti, yeni faz eklendi veya bir faz iptal edildiyse bu dosyadaki Bölüm 4'ü güncellemen gerekir. Plan ile gerçek arasında tutarsızlık olmasın.
5. **"Şu Anki Durum" bölümünü her faz sonunda güncelle.** Bölüm 10'da takip ediyoruz.

### Sapma Tespit Mekanizması

Aşağıdaki durumlardan biri olursa **sessiz kalma, açıkça uyar:**

- Kullanıcı faz dışı bir şey istediğinde (yukarıdaki şablonla)
- Kullanıcı CLAUDE.md'deki bir kuralla çelişen bir şey istediğinde ("TypeScript kullanma" dese örneğin)
- Mevcut mimariyi bozan bir değişiklik istediğinde ("event bus'ı kaldır" gibi)
- Bir kararın ileride büyük teknik borç yaratacağını gördüğünde
- Bir özelliğin gerçek IFE ortamında çalışmayacağını fark ettiğinde (örn. internet gerektiren bir çağrı)

Uyarı formatı: **"⚠️ Dikkat: [sorun]. Önerim: [alternatif]. Yine de devam edeyim mi?"**

---

## 1. Proje Bağlamı

Türk Hava Yolları'nın uçak içi eğlence sistemi (IFE) için **çocuklara özel interaktif uçuş haritası uygulaması** geliştiriyorum. Uygulama, uçağın gerçek zamanlı konumuna göre çocukların ilgisini çeken bilgilendirici içerikler, oyunlar ve rozetler sunacak.

**Hedef ortam:** Uçak koltuk arkası ekranları (Panasonic eX / Thales AVANT tabanlı IFE sistemleri). Bu sistemler modern bir Chromium runtime üzerinde HTML5 uygulamaları çalıştırabiliyor. Ekran genelde 1280x720 veya 1920x1080, dokunmatik, **internet bağlantısı yok** (offline-first zorunlu).

**Hedef kullanıcı:** 4-12 yaş arası çocuklar (yaş seçim ekranı ile içerik filtreleniyor).

**MVP kapsamı:** İstanbul → Paris uçuşu üzerinden çalışan; harita, ülke/şehir popup'ları, 1 quiz oyunu, pasaport/rozet sistemi.

**Uzun vadeli vizyon:** Birden fazla uçuş güzergahı, 10+ oyun modülü, AR-benzeri deneyimler, çoklu dil, leaderboard, koleksiyon kartları, ses hikayeleri. Bu yüzden mimari **modüler ve büyümeye hazır** olmalı.

---

## 2. Teknoloji Yığını (zorunlu)

- **Build:** Vite + TypeScript (strict mode)
- **UI:** React 18 (function components + hooks)
- **State:** Zustand (her domain için ayrı store)
- **Harita:** MapLibre GL JS — Mapbox Studio'dan ihraç edilecek özel "kids cartoon" style.json ile. Tile kaynağı geliştirme aşamasında MapTiler veya Protomaps, prodüksiyonda offline PMTiles.
- **Coğrafi hesap:** Turf.js (point-in-polygon, bearing, distance, great-circle)
- **Animasyon:** Framer Motion (UI), Lottie (karakter/illüstrasyon animasyonları)
- **Ses:** Howler.js
- **Stil:** CSS Modules veya Tailwind (tercihini Claude Code seçsin, tutarlı kullansın)
- **i18n:** react-i18next (MVP'de TR + EN, mimari 4+ dile hazır)
- **Test:** Vitest + React Testing Library (kritik core modüller için)

**Kullanılmayacaklar:** Redux, Mapbox GL JS (lisans nedeniyle), Google Maps, herhangi bir ödemeli/internet gerektiren servis runtime'da.

---

## 3. Mimari Prensipler

### 3.1 Event-Driven Core
Uygulamanın kalbi bir **event bus**. Uçuş motoru olayları yayınlar (ülke geçişi, mesafe kilometre taşları, irtifa değişiklikleri), feature modülleri bu olaylara abone olur. Yeni özellik eklemek mevcut kodu bozmamalı.

### 3.2 Adapter Pattern — Uçuş Veri Kaynağı
Geliştirme aşamasında `MockFlightAdapter` (great-circle interpolasyonu), prodüksiyonda `IFEFlightAdapter` (THY uçak içi sistem API'si) olacak. Aynı `FlightDataSource` interface'ini implement etsinler. Uygulamanın geri kalanı hangisinin çalıştığını bilmemeli.

### 3.3 Content-as-Data
Tüm içerik (ülke bilgileri, quiz soruları, popup metinleri) JSON dosyalarında. Kod içeriği bilmeyecek. İleride headless CMS'e geçiş için içerik şeması net olsun (Zod ile şema doğrulama).

### 3.4 Offline-First
Tüm asset'ler (görseller, sesler, JSON, tile'lar) bundle içinde gelecek. Hiçbir runtime fetch internet'e gitmeyecek. Service Worker'a gerek yok ama tüm import'lar relative path olsun.

### 3.5 Feature-Sliced Klasör Yapısı

```
src/
├── core/                          # Çekirdek motor — feature'lardan bağımsız
│   ├── flight/
│   │   ├── types.ts              # FlightState, FlightDataSource interface
│   │   ├── MockFlightAdapter.ts  # Geliştirme için simülatör
│   │   ├── IFEFlightAdapter.ts   # Stub — prodüksiyon için
│   │   ├── greatCircle.ts        # Yol interpolasyon hesabı
│   │   └── flightStore.ts        # Zustand store
│   ├── triggers/
│   │   ├── types.ts              # Trigger, TriggerEvent tipleri
│   │   ├── GeofenceTrigger.ts    # Ülke/bölge giriş-çıkış
│   │   ├── DistanceTrigger.ts    # Kilometre taşları
│   │   ├── TimeTrigger.ts        # Süre bazlı
│   │   └── triggerEngine.ts      # Tüm tetikleyicileri yönetir
│   ├── events/
│   │   └── eventBus.ts           # Pub/sub — basit ama tipli
│   └── geo/
│       ├── countries.geojson     # Natural Earth verisi
│       └── geoUtils.ts           # Turf wrapper'ları
│
├── features/                      # Bağımsız özellik modülleri
│   ├── map/
│   │   ├── MapView.tsx           # MapLibre container
│   │   ├── AircraftMarker.tsx    # Uçak ikonu + bearing
│   │   ├── RouteLayer.tsx        # Kesikli güzergah çizgisi
│   │   ├── LandmarkLayer.tsx     # Eyfel, Kolezyum vs.
│   │   ├── styles/
│   │   │   └── kidsCartoon.json  # MapLibre style
│   │   └── projection.ts
│   ├── popups/
│   │   ├── CountryPopup.tsx      # "İsviçre'deyiz!" tarzı
│   │   ├── PopupQueue.tsx        # Aynı anda birden fazla popup çakışmasın
│   │   └── popupStore.ts
│   ├── quiz/
│   │   ├── QuizModal.tsx
│   │   ├── QuizQuestion.tsx
│   │   ├── quizStore.ts
│   │   └── (MVP: tek bir quiz tipi — multiple choice + görsel)
│   ├── passport/
│   │   ├── PassportView.tsx      # Rozet koleksiyonu sayfası
│   │   ├── BadgeCard.tsx
│   │   ├── StampAnimation.tsx    # Damga vurma animasyonu
│   │   └── passportStore.ts
│   ├── onboarding/
│   │   ├── AgeSelector.tsx       # 4-7 / 8-11 / 12+ seçimi
│   │   ├── LanguageSelector.tsx
│   │   └── onboardingStore.ts
│   └── hud/
│       ├── ProgressBar.tsx       # %45 Journey Progress
│       ├── FlightInfoPanel.tsx   # Süre, mesafe, irtifa
│       ├── PointsBadge.tsx       # 125 pts gibi
│       └── SideNav.tsx           # Map / Flight Info / Fun Facts / Games
│
├── content/                       # JSON içerikler — kod yok
│   ├── countries/
│   │   ├── tr.json
│   │   ├── bg.json
│   │   ├── rs.json
│   │   ├── hu.json
│   │   ├── at.json
│   │   ├── de.json
│   │   ├── fr.json
│   │   └── schema.ts             # Zod schema
│   ├── landmarks/
│   │   └── ...
│   └── quizzes/
│       └── geography-basic.json
│
├── shared/
│   ├── ui/                       # Button, Modal, Card — çocuk dostu
│   ├── hooks/
│   ├── audio/                    # Howler wrapper
│   ├── animations/               # Ortak Lottie dosyaları
│   └── utils/
│
├── i18n/
│   ├── tr.json
│   ├── en.json
│   └── index.ts
│
├── assets/
│   ├── images/
│   ├── lottie/
│   ├── audio/
│   └── tiles/                    # PMTiles dosyası (opsiyonel)
│
├── App.tsx
└── main.tsx
```

### 3.6 Çocuk UX Kuralları

- **Dokunma alanları minimum 60x60 px**, tercihen 80x80
- **Yuvarlak köşeli, pastel** renkli butonlar
- **Yuvarlak hatlı font:** Fredoka, Baloo 2 veya Quicksand (Google Fonts üzerinden bundle'a göm)
- **Sesli okuma desteği** her popup için (4-7 yaş için kritik)
- **Yaş bazlı içerik filtresi:** Her içerik JSON'unda `minAge` ve `maxAge` alanı, store'dan seçili yaş aralığına göre filtrele
- **Az hareket modu (reduce motion):** Ayarlarda toggle, mide bulanması yaşayan çocuklar için animasyonları azalt
- **Yüksek kontrast modu:** WCAG AA minimum
- **Hiçbir reklam, harici link, ödeme noktası yok**
- **Ebeveyn kilidi:** Ayarlar bölümüne girmek için basit bir matematik sorusu (örn. 7 + 5 = ?)

---

## 4. MVP Görev Listesi (öncelik sırasıyla)

### Faz 1 — Temel İskelet
1. Vite + React + TypeScript projesi kur, klasör yapısını oluştur
2. Zustand store'larını boş şekilde tanımla (flight, popup, quiz, passport, onboarding)
3. EventBus ve tipli event tanımlarını yaz
4. Onboarding ekranı: yaş seçimi (4-7 / 8-11 / 12+) ve dil seçimi (TR/EN). Seçimler localStorage'a kaydedilsin (uçakta her yolculuk yeni başlasın istersen reset butonu olsun)

### Faz 2 — Uçuş Motoru
5. `FlightDataSource` interface'i, `FlightState` tipi (lat, lng, altitude, bearing, distanceTraveled, distanceRemaining, timeRemaining, progress)
6. `greatCircle.ts`: iki nokta arası great-circle yolu üzerinde t∈[0,1] için interpolasyon (Turf.js `greatCircle` + `along` kullan)
7. `MockFlightAdapter`: İstanbul (41.2753, 28.7519) → Paris CDG (49.0097, 2.5479), toplam süre konfigüre edilebilir (geliştirme için 5 dakika, demo için ayarlanabilir), `subscribe(callback)` ile her saniye yeni `FlightState` yayınlasın
8. `flightStore` MockFlightAdapter'a abone olsun, state'i tutsun

### Faz 3 — Harita
9. MapLibre kurulumu, `MapView.tsx` container component'i. Style placeholder olarak ücretsiz bir cartoon tile (MapTiler "Backdrop" veya Stadia "Stamen Watercolor") kullan, sonradan Mapbox Studio style'ı ile değiştirilecek şekilde config'i ayır
10. `AircraftMarker`: flightStore'dan lat/lng/bearing okusun, MapLibre marker olarak render et, hafif salınım animasyonu
11. `RouteLayer`: başlangıç-bitiş arası great-circle çizgisi, kesikli (`line-dasharray`), ilerlenen kısım dolu, kalan kısım yarı saydam
12. Harita kamerası uçağı takip etsin (smooth `easeTo`), zoom seviyesi 4-5 civarı, kullanıcı serbest gezebilsin ama "uçağa odaklan" butonu olsun

### Faz 4 — Tetikleyici Sistemi
13. `Trigger` interface'i: `id`, `type`, `evaluate(state: FlightState): TriggerEvent | null`, `cooldown`
14. `GeofenceTrigger`: Bir ülkenin GeoJSON polygon'una giriş yapıldığında bir kez tetiklenir (cooldown ile tekrar tetiklenmez)
15. `triggerEngine`: kayıtlı tetikleyicileri her flight state güncellemesinde değerlendirir, eşleşenleri eventBus'a yayınlar
16. MVP için 7 ülke geofence'i kaydet: TR, BG, RS, HU, AT, DE, FR (rota üzerindekiler — Claude Code rotayı doğrulasın)

### Faz 5 — İçerik ve Popup'lar
17. `content/countries/*.json` her ülke için: `name`, `capital`, `flagEmoji`, `funFacts: { minAge, maxAge, text, audio? }[]`, `landmarks`, `greetingPhrase`
18. Zod schema ile validate eden bir loader yaz
19. `CountryPopup`: ülke geçişi event'inde açılsın, yaş grubuna göre fact seç, ses simgesi varsa Howler ile oku
20. `PopupQueue`: aynı anda iki popup üst üste binmesin, sıraya alsın
21. Resimdeki gibi sol-altta köşe kartı tarzı görünüm; "X / 5 moments" sayacı

### Faz 6 — Quiz Oyunu
22. `content/quizzes/geography-basic.json`: ülke bayrakları, başkentler, ilginç gerçekler üzerinden çoktan seçmeli sorular. Her soruda `minAge`, `maxAge`, `country` (hangi ülke geçişinde tetiklenebilir) alanı
23. Quiz tetikleyicisi: bir ülke popup'ı kapandıktan 30 saniye sonra ya da kullanıcı yan menüden "Games" → "Quiz" ile açtığında
24. `QuizModal`: 4 seçenekli, görselli, doğru cevapta konfeti (canvas-confetti) + puan, yanlışta nazik geri bildirim ("Yakındın! Doğru cevap...")
25. Doğru cevap → +25 puan → flightStore'a değil, `passportStore`'a yazılsın

### Faz 7 — Pasaport / Rozet Sistemi
26. `passportStore`: `points: number`, `badges: Badge[]`, `stamps: CountryStamp[]`, `level: 'rookie' | 'pilot' | 'captain'`
27. Rozet kuralları: ilk popup okuma → "Meraklı Kaşif", 3 ülke geçişi → "Avrupa Gezgini", quiz'de 5 doğru → "Bilgili Pilot" vb. MVP için 6-8 rozet yeterli
28. `PassportView`: pasaport kitabı görünümü, sağa-sola kaydırılabilir sayfalar (Framer Motion drag), her ülke geçişinde bir damga animasyonu (Lottie)
29. Yan menüdeki "Profil" butonundan açılır

### Faz 8 — HUD ve Navigasyon
30. Üst bar: TK1839 IST → CDG, sağda profil avatarı + puan, hamburger menü
31. Alt bar (resimdeki gibi): Journey Progress + ProgressBar, Time to Destination, Distance Left, Altitude
32. Sağ yan menü: Map / Flight Info / Fun Facts / Games (her biri ayrı view)
33. Üst seviyede `<AppShell>` component'i tüm layout'u kapsasın

### Faz 9 — Cila
34. Onboarding'in ilk açılışta gelmesi, sonra atlanması
35. Reduce motion ve high contrast toggle'ları (Settings → ebeveyn kilidi arkasında)
36. TR ve EN lokalizasyon kontrolü
37. Tüm ses dosyaları için fallback (ses yoksa metin gösterilsin)
38. Performans: harita render-on-demand modu, gereksiz re-render'ları React.memo ile engelle

---

## 5. Mock Veri ve Test Senaryosu

Geliştirme ekranında bir **debug paneli** olsun (sadece dev mode'da görünür):
- Uçuş hızını değiştirme (1x, 10x, 100x — ülke geçişlerini hızlıca test etmek için)
- Konum atlatma butonu ("İsviçre üstüne ışınla")
- Yaş grubu hızlı değiştirme
- Tüm rozetleri sıfırlama

---

## 6. Kod Kalitesi

- TypeScript strict mode, `any` kullanma
- Her core modül için en az 1 unit test (Vitest)
- ESLint + Prettier yapılandır
- Component'ler 200 satırı geçmesin, geçerse parçala
- Magic number kullanma — sabitler `constants.ts`'te
- Türkçe yorum yazabilirsin ama değişken isimleri İngilizce olsun

---

## 7. Teslim Edileceler

1. Çalışan `npm run dev` ile lokal demo
2. README.md: kurulum, klasör mantığı, yeni ülke/quiz/rozet ekleme rehberi
3. `docs/architecture.md`: event flow diagramı (mermaid), adapter pattern açıklaması
4. `docs/content-authoring.md`: içerik ekibi için JSON şema rehberi
5. Build edilebilir prodüksiyon bundle (`npm run build`)

---

## 8. İlk Adım

**Bölüm 0'daki çalışma disiplinini okuduğunu ve kabul ettiğini bana bir cümleyle teyit et.** Sonra Faz 1'e başla.

Faz 1 bittiğinde **dur ve onay bekle.** Bana şunu ver:
- Hangi dosyalar oluştu (klasör ağacı)
- Hangi npm paketleri yüklendi ve neden
- Aldığın mimari kararlar (varsa) — Bölüm 10'daki ADR tablosuna ekle
- Bir sonraki fazda yapılacakların özeti

Onay verdikten sonra Faz 2'ye geçeriz. Bu döngü 9 faz boyunca devam edecek.

---

## 9. Özellikle Dikkat

- **Coğrafi doğruluk:** Great-circle rotası gerçek uçuş rotalarına yakın olsun. Turf.js'in `greatCircle` fonksiyonu bunu doğru hesaplar.
- **MapLibre style:** Mapbox Studio'dan ihraç edilen style.json'u beklediğimi varsay. Şimdilik MapTiler'ın "Backdrop" veya benzer ücretsiz cartoon stilini kullan, ama style yolunu tek bir config dosyasından oku ki sonradan değiştirmek bir satır olsun.
- **Tile maliyeti:** Geliştirmede MapTiler ücretsiz tier yeterli ama API key'i `.env` dosyasında tut, repo'ya commit etme.
- **Görsel asset'ler:** Henüz illüstrasyonlar yok. Placeholder olarak emoji veya basit SVG kullan, designer dosyaları ekleyince kolayca değiştirilebilir olsun.

---

## 10. Şu Anki Durum

> **Bu bölümü her faz sonunda güncelle.** Hangi fazdayız, hangi kararlar alındı, hangi takip işleri var — buradan görelim.

### Aktif Faz
- 🚧 **Faz 1 — Temel İskelet** (henüz başlanmadı)

### Tamamlanan Fazlar
*(Henüz yok)*

### Bekleyen Fazlar
- ⏳ Faz 2 — Uçuş Motoru
- ⏳ Faz 3 — Harita
- ⏳ Faz 4 — Tetikleyici Sistemi
- ⏳ Faz 5 — İçerik ve Popup'lar
- ⏳ Faz 6 — Quiz Oyunu
- ⏳ Faz 7 — Pasaport / Rozet Sistemi
- ⏳ Faz 8 — HUD ve Navigasyon
- ⏳ Faz 9 — Cila

### Alınan Mimari Kararlar (ADR — Architecture Decision Records)
*(Her önemli teknik karar buraya kısa açıklamayla eklensin. Format: tarih — karar — gerekçe)*

| Tarih | Karar | Gerekçe |
|-------|-------|---------|
| - | - | - |

### Açık Sorular / Takip İşleri
*(Çözülmesi gereken belirsizlikler, ileride dönülecek konular)*

- [ ] THY'nin gerçek IFE API kontratı netleşmedi — `IFEFlightAdapter` stub olarak kalacak
- [ ] Mapbox Studio çocuksu stili henüz hazır değil — placeholder tile kullanılıyor
- [ ] İçerik üretim süreci (designer + içerik ekibi) tanımlanmadı

### Bilinen Teknik Borçlar
*(Bilinçli olarak ertelenmiş işler — unutmayalım)*

*(Henüz yok)*
