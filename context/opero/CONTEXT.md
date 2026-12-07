# CONTEXT.md — Opero Online

> Ürün bağlam dosyası. Şirket geneli için kök [CONTEXT.md](../../CONTEXT.md).

## Özet

Opero Online, KOBİ'ler için **bulut tabanlı (SaaS)** operasyon yazılımıdır: iş & müşteri takibi, saha ziyaretleri,
araç/filo yönetimi ve maliyet analizi tek yerde. Tarayıcıdan çalışır (bilgisayar, tablet, telefon; PWA olarak ana
ekrana eklenebilir), çok kullanıcılıdır, değişiklikler tüm cihazlara anında yansır.

- **Slug:** `opero` (URL'ler korunuyor: `/products/opero/…`)
- **Ürün sitesi:** https://operoonline.com · kayıt: https://operoonline.com/kayit
- **Kategori / etiket:** İşletme · Web (SaaS) — B2B
- **Birincil pazar / dil:** Türkiye / TR
- **Konumlandırma:** "Excel'den fazlası, ERP'den yalını" — yatay KOBİ ürünü (2026-07-23 pivotu; kapı üretimi yalnız köken).

## Platform & dağıtım

- `platform: "web"` → ana CTA **"14 Gün Ücretsiz Deneyin"** (operoonline.com/kayit), ikincil **"Demo & Bilgi Al"** (/contact/).
- Mağaza linki yok (`STORE_URLS.opero = {}`).
- Yeni kayıtlar şu an kademeli açılıyor; kayıt kapalıyken /kayit bekleme listesi formu gösterir.
- Fiyatlar henüz kilitlenmedi → sitede **fiyat rakamı yazılmaz**.

## Hedef kitle

Teknik servis & bakım · klima/asansör/tesisat · montaj ekipleri · küçük üretim atölyeleri · araç filosu olan işletmeler.
Karar verici: işletme sahibi / operasyon yöneticisi.

## Modüller / öne çıkanlar

- İş & Müşteri: durum hattı, öncelik/termin, atama, not/foto, ziyaret planlama, tekrar eden işler, iş emri yazdırma
- Araç/Filo: muayene, sigorta, kasko, MTV, emisyon; masraf ve km; süresi yaklaşan evrak uyarıları
- Maliyet: maliyet kalemi kataloğu, ürün şablonları (reçete), işe göre maliyet, toplu zam
- Uygulama içi + e-posta hatırlatmaları (firmanın seçtiği saatte); özel alanlar ve iş tipleri
- Roller (yönetici/kullanıcı), denetim kayıtları, KVKK anonimleştirme, AB (Frankfurt) veri merkezi
- ⚠️ WhatsApp/SMS henüz canlı değil — sitede vaat edilmez.

## Yasal

- Bağlayıcı metinler operoonline.com'da: `/kvkk-aydinlatma`, `/kullanim-kosullari` (hukukçu onayı bekleyen taslaklar).
- bugalgo.com'daki privacy/terms sayfaları **özet** + bu metinlere link; altında eski masaüstü sürüm için ek bölüm var.
- Destek e-postası: destek@operoonline.com

## Masaüstü (çevrimdışı) sürüm

Windows için çevrimdışı Opero masaüstü sürümü donduruldu (yalnız hata düzeltmesi). Yeni özellikler online'a gelir.
Geçişte müşteri + araç + açık iş + medya taşınır.

## Görseller

`public/images/products/opero/screenshots/01-07.jpg` — kurgusal demo firması ("Atlas") ile alınmış masaüstü ekran
görüntüleri (1600px). Kaynak: opero_online repo `marketing-assets/screenshots/2026-11-23-sonra/desktop/`.

## Canlı URL'ler

- Ürün: https://bugalgo.com/products/opero/
- Gizlilik: https://bugalgo.com/products/opero/privacy/
- Kullanım Koşulları: https://bugalgo.com/products/opero/terms/
- Destek: https://bugalgo.com/products/opero/support/
