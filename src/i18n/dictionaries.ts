export type Lang = "tr" | "en";

export const dictionaries = {
  tr: {
    nav: {
      home: "Ana Sayfa",
      products: "Ürünler",
      about: "Hakkımızda",
      contact: "İletişim",
    },
    common: {
      learnMore: "Detaylı Bilgi",
      exploreProducts: "Ürünleri Keşfet",
      contactUs: "İletişim",
      backHome: "Ana Sayfaya Dön",
      otherProducts: "Diğer uygulamalarımız",
      legalAndSupport: "Yasal ve destek",
      support: "Destek",
      privacyPolicy: "Gizlilik Politikası",
      termsOfUse: "Kullanım Sözleşmesi",
      deleteAccount: "Hesap Silme",
      screenshots: "Uygulamadan görünümler",
      demoVideo: "Tanıtım videosu",
      replay: "Tekrar İzle",
      desktopApp: "Windows Masaüstü Uygulaması",
      requestDemo: "Demo isteyin",
      tryFree: "14 gün ücretsiz deneyin",
      webApp: "Web · Masaüstü · Mobil — tarayıcıdan çalışır",
      trialNote: "Kredi kartı gerekmez. Kurulum yok; hesabınızı açıp hemen başlayın.",
      modules: "Modüller",
      highlights: "Öne çıkan özellikler",
      whoIsItFor: "Kimler için?",
    },
    hero: {
      eyebrow: "Teknoloji · Mobil & Web Uygulamaları",
      title: "Günlük hayatı kolaylaştıran modern uygulamalar",
      subtitle:
        "Bugalgo, gizliliği ön planda tutan, kullanıcı odaklı mobil ve web uygulamaları geliştirir. Ürünlerimiz App Store, Google Play ve web üzerinden kullanıcılarıyla buluşuyor.",
    },
    products: {
      title: "Ürünlerimiz",
      subtitle:
        "Geliştirdiğimiz uygulamalarla farklı alanlarda kullanıcılarımıza değer katıyoruz.",
      acikeczane: {
        name: "AçıkEczane",
        tag: "Sağlık",
        short:
          "Nöbetçi eczane bilgilerine anında ulaşın, eczanelerle uçtan uca şifreli mesajlaşma ile güvenle iletişim kurun.",
        long: "AçıkEczane, Türkiye genelindeki nöbetçi eczaneleri konumunuza göre listeler ve eczanelerle uçtan uca şifreli mesajlaşma imkanı sunar. Anonim, hızlı ve güvenli sağlık iletişimi için tasarlandı.",
        features: [
          "Konum bazlı nöbetçi eczane listesi",
          "Uçtan uca şifreli mesajlaşma",
          "Anonim kullanım — kayıt gerektirmez",
          "Eczane detayları, telefon ve yol tarifi",
          "Türkiye geneli kapsam",
        ],
      },
      sinavkocu: {
        name: "Sınav Koçu",
        tag: "Eğitim",
        short:
          "YKS, LGS, KPSS, ALES, DGS için akıllı pomodoro çalışma takibi. Ders bazlı istatistikler ve başarım sistemi.",
        long: "Sınav Koçu, sınav adayları için akıllı pomodoro tabanlı çalışma takip uygulamasıdır. Ders bazında detaylı istatistikler, çalışma planları ve motive edici başarım sistemi içerir.",
        features: [
          "Akıllı pomodoro zamanlayıcı",
          "Ders bazlı çalışma istatistikleri",
          "Haftalık ve aylık çalışma planları",
          "Başarım ve hedef sistemi",
          "YKS, LGS, KPSS, ALES, DGS desteği",
        ],
      },
      lumnos: {
        name: "Lumnos",
        tag: "Eğitim · Global",
        short:
          "Smart Pomodoro study tracker for exam candidates worldwide. Detailed statistics, study plans, achievement system, and 25 color themes.",
        long: "Lumnos, dünya genelindeki öğrenciler için akıllı pomodoro tabanlı çalışma takip uygulamasıdır. 25 renk teması, detaylı istatistikler ve başarım sistemi ile çalışmanızı keyifli hale getirir.",
        features: [
          "Smart Pomodoro tracking",
          "Detailed study analytics",
          "Custom study plans",
          "Achievement system",
          "25 beautiful color themes",
        ],
      },
      opero: {
        name: "Opero",
        tag: "İşletme · Masaüstü",
        short:
          "Üretim, montaj ve saha hizmeti veren işletmeler için iş, müşteri ve araç operasyonlarını tek masaüstünde toplayan, çevrimdışı ve KVKK uyumlu yönetim yazılımı.",
        long: "Opero; üretim, montaj ve saha hizmeti veren işletmeler (mobilya, doğrama, cam, metal işleme, asansör, iklimlendirme, teknik servis ve daha fazlası) için tasarlanmış, tamamen çevrimdışı çalışan masaüstü operasyon yazılımıdır. İş & müşteri takibi, saha ziyaretleri, araç yönetimi (evrak, masraf, periyodik kontroller) ve otomatik hatırlatmaları tek bir yerde toplar. Verileriniz cihazınızda kalır; rol bazlı erişim ve KVKK uyumlu altyapı ile güvenle çalışır.",
        features: [
          "İş & müşteri takibi — durum hattı, termin ve gecikme uyarıları",
          "Saha ziyaret planlama ve tek tıkla iş emri PDF çıktısı",
          "Araç yönetimi: evrak, masraf ve periyodik kontroller (muayene, sigorta, MTV)",
          "Otomatik hatırlatmalar — e-posta, WhatsApp ve SMS",
          "Rol bazlı giriş (yönetici / kullanıcı) ve denetim kayıtları",
          "Çevrimdışı çalışma, yerel veri ve zaman damgalı yedekleme",
          "KVKK uyumlu — verileriniz cihazınızda kalır",
        ],
      },
      "opero-online": {
        name: "Opero Online",
        tag: "İşletme · Web (SaaS)",
        short:
          "KOBİ'ler için iş & müşteri takibi, araç/filo yönetimi ve maliyet analizini tek yerde toplayan bulut tabanlı operasyon yazılımı. Bilgisayardan da telefondan da aynı veriye erişin.",
        long: "Opero Online; saha servisi, montaj, küçük üretim ve araç filosu olan işletmeler için geliştirilmiş bulut tabanlı bir operasyon yazılımıdır. İşlerinizi, müşterilerinizi, saha ziyaretlerinizi ve araçlarınızı tek ekrandan yönetir; termin yaklaşan işleri, süresi dolan araç evraklarını ve geciken kontrolleri sizin yerinize takip eder. Excel'den fazlası, ERP'den yalını: kurulum gerektirmez, tarayıcıdan çalışır ve ekibinizdeki herkes aynı güncel veriyi görür. Verileriniz AB (Frankfurt) veri merkezinde, KVKK gözetilerek saklanır.",
        modules: [
          {
            title: "İş & Müşteri Takibi",
            desc: "Açık → Atandı → Sahada → Çözüldü → Kapandı durum hattı, öncelik ve termin takibi, personel ataması, notlar ve fotoğraflar. Ziyaret planlama, tekrar eden işler ve yazdırılabilir iş emri.",
          },
          {
            title: "Araç / Filo Yönetimi",
            desc: "Muayene, trafik sigortası, kasko, MTV ve egzoz emisyonu gibi periyodik kontroller; araç masrafları ve kilometre takibi. Süresi yaklaşan ve eksik evraklar için otomatik uyarılar.",
          },
          {
            title: "Maliyet Analizi",
            desc: "Malzeme, işçilik ve nakliye kalemlerinden oluşan birim fiyat kataloğu, ürün şablonları (reçete) ve işe göre maliyet hesabı. Toplu zam/indirim ve raporlama.",
          },
        ],
        audiences: [
          "Teknik servis & bakım",
          "Klima, asansör ve tesisat",
          "Montaj ekipleri (kapı, pencere, mobilya, cam)",
          "Küçük üretim atölyeleri",
          "Araç filosu olan işletmeler",
          "Saha ekibi yöneten her KOBİ",
        ],
        features: [
          "Her cihazdan erişim — bilgisayar, tablet ve telefon; değişiklikler tüm ekranlara anında yansır",
          "Ana sayfada aksiyon listesi: geciken işler, yaklaşan terminler, hareketsiz işler ve araç uyarıları",
          "Telefon kamerasıyla sahadan fotoğraf ve belge yükleme",
          "Uygulama içi ve e-posta hatırlatmaları — her gün firmanızın seçtiği saatte",
          "Firmanıza göre uyarlanır: kendi iş tiplerinizi ve özel alanlarınızı tanımlayın",
          "Müşterileri CSV ile toplu içe aktarma; listeleri ve raporları CSV olarak indirme",
          "Yönetici ve kullanıcı rolleri, kim neyi değiştirdi gösteren denetim kayıtları",
          "KVKK gözetilerek tasarlandı: AB (Frankfurt) veri merkezi, kişisel veri anonimleştirme",
        ],
      },
      evocafe: {
        name: "EvoCafe",
        tag: "Restoran & Kafe · Masaüstü",
        short:
          "Kafe ve restoranlar için adisyon, masa, stok ve cari yönetimini tek masaüstünde toplayan, çevrimdışı çalışan POS yazılımı.",
        long: "EvoCafe, kafe ve restoranlar için tasarlanmış, tamamen çevrimdışı çalışan bir masaüstü POS (satış noktası) yazılımıdır. Masa planı, hızlı adisyon, hesap bölme, stok & reçete takibi, cari hesaplar, masraf yönetimi ve gün sonu (Z) raporlarını tek bir yerde toplar. PIN ile hızlı personel girişi ve rol bazlı yetki sunar; verileriniz cihazınızda kalır ve otomatik yedeklenir.",
        features: [
          "Masa planı ve anlık masa durumu — taşıma, birleştirme ve adisyon takibi",
          "Hızlı adisyon ve sepet — kategori bazlı ürün ızgarası",
          "Hesap bölme (ürüne göre veya eşit) ve nakit / kart / veresiye / ikram ödemeleri",
          "Süre bazlı ürünler — PlayStation, bilardo ve masa kiralama için dakika/saat ücretlendirme",
          "Stok ve reçete takibi — malzeme bazlı otomatik stok düşümü",
          "Cari hesaplar (müşteri / tedarikçi), masraf yönetimi ve gün sonu Z-raporu",
          "PIN ile giriş, rol bazlı yetki (yönetici / garson)",
          "Çevrimdışı çalışma, yerel veri ve otomatik yedekleme",
        ],
      },
    },
    values: {
      title: "Değerlerimiz",
      subtitle: "Her uygulamamızın arkasındaki ilkeler.",
      items: [
        {
          title: "Gizlilik önce",
          desc: "Kullanıcı verisini minimum tutuyor, mümkün olduğunda anonim çalışıyoruz.",
        },
        {
          title: "Uçtan uca şifreleme",
          desc: "Mesajlaşma içeren uygulamalarımızda, örneğin AçıkEczane'de, şifreleme standarttır.",
        },
        {
          title: "KVKK uyumlu",
          desc: "Türkiye merkezli olarak KVKK uyumlu altyapıyla çalışıyoruz.",
        },
        {
          title: "Kullanıcı odaklı",
          desc: "Sade arayüz, hızlı performans ve gerçek hayatta işe yarayan özellikler.",
        },
      ],
    },
    stats: {
      title: "Rakamlarla Bugalgo",
      items: [
        { value: "4+", label: "Yayında Uygulama" },
        { value: "E2E", label: "Uçtan Uca Şifreleme" },
        { value: "KVKK", label: "Uyumlu Altyapı" },
        { value: "iOS+Android", label: "App Store & Google Play" },
      ],
    },
    cta: {
      title: "Uygulamalarımızı bugün indirin",
      subtitle: "App Store ve Google Play üzerinden tüm ürünlerimize ulaşabilirsiniz.",
    },
    home: {
      slogan: "Adında bug var, uygulamalarında yok.",
      intro:
        "İstanbul'da küçük bir ekibiz. Nöbetçi eczane bulmaktan kafe adisyonuna, günlük işler için uygulamalar yapıyoruz.",
      forPhone: "Telefonunuz için",
      forBusiness: "İşletmeniz için",
      spotTitle: "Gece yarısı ilaç lazım olduğunda",
      spotText: "AçıkEczane, bulunduğunuz yere en yakın nöbetçi eczaneyi gösterir. Kayıt olmanız gerekmez.",
      spotPoints: [
        "Türkiye genelinde nöbetçi eczane listesi",
        "Tek dokunuşla arama ve yol tarifi",
        "Eczacıya uçtan uca şifreli mesaj",
      ],
      spotMore: "Uygulamayı inceleyin",
      spotImageAlt: "AçıkEczane'de bir nöbetçi eczanenin adresi, telefonu ve haritası",
    },
    apps: {
      acikeczane: { line: "En yakın nöbetçi eczane, eczacıya şifreli mesaj", platform: "iOS ve Android" },
      sinavkocu: { line: "YKS, LGS ve KPSS için pomodoro ve ders istatistiği", platform: "iOS ve Android" },
      lumnos: { line: "Dünya genelinde sınav adayları için çalışma takipçisi", platform: "Android, İngilizce" },
      opero: { line: "Saha, montaj ve üretim işleri için iş ve araç takibi", platform: "Windows" },
      "opero-online": { line: "Opero'nun tarayıcıdan çalışan sürümü", platform: "Web, 14 gün ücretsiz" },
      evocafe: { line: "Kafe ve restoranlar için adisyon, masa ve stok", platform: "Windows ve macOS" },
    },
    store: {
      appStore: "App Store'dan indirin",
      googlePlay: "Google Play'den indirin",
    },
    about: {
      title: "Hakkımızda",
      subtitle: "Teknoloji ile topluma değer katmayı hedefliyoruz.",
      paragraphs: [
        "Bugalgo, sağlık ve günlük yaşam alanında yenilikçi mobil uygulamalar geliştiren bir teknoloji girişimidir.",
        "Kullanıcı gizliliğini ön planda tutarak, uçtan uca şifreleme ve anonim kullanım gibi ileri güvenlik standartlarıyla ürünler oluşturuyoruz.",
        "Türkiye merkezli olarak faaliyet gösteriyoruz ve ürünlerimiz App Store ve Google Play'de yayındadır.",
      ],
    },
    contact: {
      title: "İletişime geçin",
      subtitle: "Sorularınız veya iş birlikleriniz için bize ulaşın.",
      name: "Adınız",
      email: "E-posta",
      message: "Mesajınız",
      send: "Mesajı gönder",
      sending: "Gönderiliyor…",
      success: "Mesajınız iletildi. En kısa sürede dönüş yapacağız.",
      error: "Mesaj gönderilemedi. Lütfen tekrar deneyin.",
      emailLabel: "E-posta",
      locationLabel: "Konum",
      webLabel: "Web",
      location: "İstanbul, Türkiye",
    },
    footer: {
      tagline: "Modern, güvenli, kullanıcı odaklı uygulamalar.",
      products: "Ürünler",
      company: "Şirket",
      rights: "Tüm hakları saklıdır.",
    },
  },
  en: {
    nav: {
      home: "Home",
      products: "Products",
      about: "About",
      contact: "Contact",
    },
    common: {
      learnMore: "Learn More",
      exploreProducts: "Explore Products",
      contactUs: "Contact",
      backHome: "Back to home",
      otherProducts: "Our other products",
      legalAndSupport: "Legal & Support",
      support: "Support",
      privacyPolicy: "Privacy Policy",
      termsOfUse: "Terms of Use",
      deleteAccount: "Delete Account",
      screenshots: "App Screenshots",
      demoVideo: "Watch the demo",
      replay: "Replay",
      desktopApp: "Windows Desktop App",
      requestDemo: "Request a Demo",
      tryFree: "Start a 14-day free trial",
      webApp: "Web · Desktop · Mobile — runs in the browser",
      trialNote: "No credit card required. Nothing to install — sign up and get started.",
      modules: "Modules",
      highlights: "Highlights",
      whoIsItFor: "Who is it for?",
    },
    hero: {
      eyebrow: "Technology · Mobile & Web Apps",
      title: "Modern apps that simplify everyday life",
      subtitle:
        "Bugalgo builds privacy-first, user-centric mobile and web applications. Our products are available on the App Store, Google Play and the web.",
    },
    products: {
      title: "Our Products",
      subtitle: "Apps we've built to bring real value to people across different domains.",
      acikeczane: {
        name: "AcikEczane",
        tag: "Healthcare",
        short:
          "Find on-duty pharmacies instantly and chat with them securely via end-to-end encryption.",
        long: "AcikEczane lists on-duty pharmacies across Turkey based on your location and lets you reach them via end-to-end encrypted messaging. Designed for anonymous, fast and secure healthcare communication.",
        features: [
          "Location-based on-duty pharmacy list",
          "End-to-end encrypted messaging",
          "Anonymous use — no signup required",
          "Pharmacy details, phone and directions",
          "Nationwide coverage in Turkey",
        ],
      },
      sinavkocu: {
        name: "Sinav Kocu",
        tag: "Education",
        short:
          "Smart pomodoro study tracker for YKS, LGS, KPSS, ALES, DGS exams with detailed statistics.",
        long: "Sinav Kocu is a smart pomodoro-based study tracker for exam candidates. It includes per-subject statistics, study plans and a motivating achievement system.",
        features: [
          "Smart pomodoro timer",
          "Per-subject study analytics",
          "Weekly and monthly study plans",
          "Achievement and goal system",
          "Supports YKS, LGS, KPSS, ALES, DGS",
        ],
      },
      lumnos: {
        name: "Lumnos",
        tag: "Education · Global",
        short:
          "Smart Pomodoro study tracker for exam candidates worldwide. Detailed statistics and 25 color themes.",
        long: "Lumnos is a smart pomodoro-based study tracker built for students worldwide. With 25 color themes, detailed analytics and an achievement system, it makes studying enjoyable.",
        features: [
          "Smart Pomodoro tracking",
          "Detailed study analytics",
          "Custom study plans",
          "Achievement system",
          "25 beautiful color themes",
        ],
      },
      opero: {
        name: "Opero",
        tag: "Business · Desktop",
        short:
          "An offline, KVKK-compliant desktop suite that unifies job, customer and vehicle operations for manufacturing, installation and field-service businesses.",
        long: "Opero is a fully offline desktop operations suite built for manufacturing, installation and field-service businesses (furniture, windows & façades, glass, metalwork, elevators, HVAC, technical service and more). It brings job & customer tracking, field visits, vehicle management (documents, expenses, periodic inspections) and automated reminders together in one place. Your data stays on your device, secured by role-based access and a KVKK-compliant foundation.",
        features: [
          "Job & customer tracking — status pipeline, due dates and overdue alerts",
          "Field-visit planning and one-click work-order PDF export",
          "Vehicle management: documents, expenses and periodic inspections (inspection, insurance, road tax)",
          "Automated reminders — email, WhatsApp and SMS",
          "Role-based login (admin / user) and audit logging",
          "Offline operation, local data and timestamped backups",
          "KVKK compliant — your data never leaves the device",
        ],
      },
      "opero-online": {
        name: "Opero Online",
        tag: "Business · Web (SaaS)",
        short:
          "Cloud-based operations software for small businesses: job & customer tracking, vehicle/fleet management and cost analysis in one place. Same data on your computer and your phone.",
        long: "Opero Online is cloud-based operations software for field-service, installation, small manufacturing and fleet-owning businesses. Manage jobs, customers, field visits and vehicles from a single screen while Opero keeps an eye on approaching due dates, expiring vehicle documents and missed inspections for you. More than a spreadsheet, leaner than an ERP: nothing to install, it runs in the browser and everyone on your team sees the same up-to-date data. Your data is stored in an EU (Frankfurt) data centre with KVKK (Turkish data protection law) in mind.",
        modules: [
          {
            title: "Jobs & Customers",
            desc: "Open → Assigned → On site → Resolved → Closed pipeline, priorities and due dates, staff assignment, notes and photos. Visit planning, recurring jobs and printable work orders.",
          },
          {
            title: "Vehicles / Fleet",
            desc: "Periodic checks such as inspection, traffic insurance, comprehensive insurance, road tax and emissions; vehicle expenses and mileage. Automatic alerts for expiring and missing documents.",
          },
          {
            title: "Cost Analysis",
            desc: "A unit-price catalogue of material, labour and freight items, product templates (bills of materials) and per-job costing. Bulk price adjustments and reporting.",
          },
        ],
        audiences: [
          "Technical service & maintenance",
          "HVAC, elevators and plumbing",
          "Installation crews (doors, windows, furniture, glass)",
          "Small manufacturing workshops",
          "Businesses with a vehicle fleet",
          "Any SME running a field team",
        ],
        features: [
          "Access from any device — computer, tablet and phone; changes show up on every screen instantly",
          "Action list on the home screen: overdue jobs, upcoming due dates, idle jobs and vehicle alerts",
          "Upload photos and documents from the field with your phone camera",
          "In-app and email reminders — every day at the hour your company chooses",
          "Adapts to your business: define your own job types and custom fields",
          "Bulk-import customers from CSV; export lists and reports as CSV",
          "Admin and user roles, plus audit logs showing who changed what",
          "Built with KVKK in mind: EU (Frankfurt) data centre, personal-data anonymisation",
        ],
      },
      evocafe: {
        name: "EvoCafe",
        tag: "Restaurant POS · Desktop",
        short:
          "An offline desktop POS that unifies orders, tables, inventory and accounts in one place for cafés and restaurants.",
        long: "EvoCafe is a fully offline desktop POS (point-of-sale) suite built for cafés and restaurants. It brings the table floor plan, fast order taking, bill splitting, inventory & recipe tracking, customer/supplier accounts, expense management and end-of-day (Z) reports together in one place. Staff sign in with a PIN under role-based permissions; your data stays on the device and is backed up automatically.",
        features: [
          "Table floor plan with live status — transfer, merge and per-table tabs",
          "Fast order taking with a category-based product grid",
          "Bill splitting (by item or equal) and cash / card / credit / comp payments",
          "Time-based products — per-minute/hour billing for PlayStation, billiards and table rentals",
          "Inventory & recipe tracking with automatic ingredient-based stock deduction",
          "Customer/supplier accounts, expense management and end-of-day Z-report",
          "PIN login with role-based access (admin / waiter)",
          "Offline operation, local data and automatic backups",
        ],
      },
    },
    values: {
      title: "Our Values",
      subtitle: "The principles behind every product we ship.",
      items: [
        {
          title: "Privacy First",
          desc: "We collect minimal user data and stay anonymous wherever possible.",
        },
        {
          title: "End-to-End Encryption",
          desc: "E2E encryption is standard in all our messaging-based products.",
        },
        {
          title: "KVKK Compliant",
          desc: "Operating from Turkey on a KVKK / GDPR-aligned infrastructure.",
        },
        {
          title: "User Centric",
          desc: "Clean UI, fast performance and features that actually matter day-to-day.",
        },
      ],
    },
    stats: {
      title: "Bugalgo by the numbers",
      items: [
        { value: "4+", label: "Live Apps" },
        { value: "E2E", label: "End-to-End Encryption" },
        { value: "KVKK", label: "Compliant Infrastructure" },
        { value: "iOS+Android", label: "App Store & Google Play" },
      ],
    },
    cta: {
      title: "Download our apps today",
      subtitle: "All our products are available on the App Store and Google Play.",
    },
    home: {
      slogan: "Bug in the name. Not in the apps.",
      intro:
        "We're a small team in Istanbul. From finding an open pharmacy to running a café, we build apps for everyday work.",
      forPhone: "For your phone",
      forBusiness: "For your business",
      spotTitle: "When you need medicine at midnight",
      spotText: "AçıkEczane shows the on-duty pharmacy closest to you. No sign-up needed.",
      spotPoints: [
        "On-duty pharmacies across Türkiye",
        "One-tap call and directions",
        "End-to-end encrypted messages to the pharmacist",
      ],
      spotMore: "See the app",
      spotImageAlt: "An on-duty pharmacy's address, phone and map in AçıkEczane",
    },
    apps: {
      acikeczane: { line: "Nearest on-duty pharmacy, encrypted chat with the pharmacist", platform: "iOS and Android, Turkish" },
      sinavkocu: { line: "Pomodoro timer and subject stats for Turkish exams", platform: "iOS and Android, Turkish" },
      lumnos: { line: "Study tracker for exam candidates worldwide", platform: "Android" },
      opero: { line: "Job and vehicle tracking for field, install and production work", platform: "Windows" },
      "opero-online": { line: "Opero, running in your browser", platform: "Web, 14-day free trial" },
      evocafe: { line: "Orders, tables and stock for cafés and restaurants", platform: "Windows and macOS" },
    },
    store: {
      appStore: "Download on the App Store",
      googlePlay: "Get it on Google Play",
    },
    about: {
      title: "About Us",
      subtitle: "We aim to create value for society through technology.",
      paragraphs: [
        "Bugalgo is a technology venture building innovative mobile applications in healthcare and daily life.",
        "We put user privacy first, applying advanced security standards such as end-to-end encryption and anonymous usage in our products.",
        "We operate from Turkey and our products are available on the App Store and Google Play.",
      ],
    },
    contact: {
      title: "Get in touch",
      subtitle: "Reach out for questions or partnership opportunities.",
      name: "Your name",
      email: "Email",
      message: "Your message",
      send: "Send message",
      sending: "Sending…",
      success: "Your message has been sent. We'll get back to you soon.",
      error: "Could not send your message. Please try again.",
      emailLabel: "Email",
      locationLabel: "Location",
      webLabel: "Web",
      location: "Istanbul, Türkiye",
    },
    footer: {
      tagline: "Modern, secure, user-centric apps.",
      products: "Products",
      company: "Company",
      rights: "All rights reserved.",
    },
  },
};

type DeepMutable<T> = { -readonly [K in keyof T]: T[K] extends object ? DeepMutable<T[K]> : T[K] };
export type Dict = DeepMutable<(typeof dictionaries)["tr"]>;
