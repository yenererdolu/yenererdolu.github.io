export type ProductSlug = "acikeczane" | "sinavkocu" | "lumnos" | "opero" | "opero-online" | "evocafe";

export type ProductMeta = {
  slug: ProductSlug;
  iconUrl: string;
  gradient: string;
  /**
   * "mobile" (App Store / Google Play) varsayılan; "desktop" → mağaza yerine demo/iletişim CTA;
   * "web" → tarayıcıdan çalışan SaaS: `signupUrl` ana CTA, demo/iletişim ikincil CTA.
   */
  platform?: "mobile" | "desktop" | "web";
  /** platform "web" için: ürünün kendi sitesi ve kayıt/deneme adresi. */
  webUrl?: string;
  signupUrl?: string;
  /** Ekran görüntüleri yatay (masaüstü) ise galeride daha geniş gösterilir. */
  screenshotOrientation?: "portrait" | "landscape";
  screenshots?: string[];
  youtubeVideoId?: string;
  videoUrl?: string;
};

export const PRODUCTS: ProductMeta[] = [
  {
    slug: "acikeczane",
    iconUrl: "/images/products/acikeczane.png",
    gradient: "bg-gradient-to-br from-rose-200 via-red-200 to-orange-100",
    youtubeVideoId: "F8eSZE3oBFU",
    screenshots: [
      "/images/products/acikeczane/screenshots/01.jpeg",
      "/images/products/acikeczane/screenshots/02.jpeg",
      "/images/products/acikeczane/screenshots/03.jpeg",
      "/images/products/acikeczane/screenshots/04.jpeg",
      "/images/products/acikeczane/screenshots/05.jpeg",
      "/images/products/acikeczane/screenshots/06.jpeg",
      "/images/products/acikeczane/screenshots/07.jpeg",
    ],
  },
  {
    slug: "sinavkocu",
    iconUrl: "/images/products/sinavkocu.png",
    gradient: "bg-gradient-to-br from-sky-200 via-indigo-200 to-violet-100",
    screenshots: [
      "/images/products/sinavkocu/screenshots/01.png",
      "/images/products/sinavkocu/screenshots/02.png",
      "/images/products/sinavkocu/screenshots/03.png",
      "/images/products/sinavkocu/screenshots/04.png",
      "/images/products/sinavkocu/screenshots/05.png",
    ],
  },
  {
    slug: "lumnos",
    iconUrl: "/images/products/lumnos.png",
    gradient: "bg-gradient-to-br from-amber-200 via-yellow-100 to-emerald-100",
    videoUrl: "/videos/lumnos/demo.mp4",
    screenshots: [
      "/images/products/lumnos/screenshots/01.png",
      "/images/products/lumnos/screenshots/02.jpg",
      "/images/products/lumnos/screenshots/03.jpg",
      "/images/products/lumnos/screenshots/04.jpg",
      "/images/products/lumnos/screenshots/05.png",
      "/images/products/lumnos/screenshots/06.png",
      "/images/products/lumnos/screenshots/07.png",
      "/images/products/lumnos/screenshots/08.png",
    ],
  },
  {
    slug: "opero",
    iconUrl: "/images/products/opero.png",
    gradient: "bg-gradient-to-br from-indigo-200 via-sky-100 to-teal-100",
    platform: "desktop",
    screenshots: [
      "/images/products/opero/screenshots/01.jpg",
      "/images/products/opero/screenshots/02.jpg",
      "/images/products/opero/screenshots/03.jpg",
      "/images/products/opero/screenshots/04.jpg",
      "/images/products/opero/screenshots/05.jpg",
      "/images/products/opero/screenshots/06.jpg",
      "/images/products/opero/screenshots/07.jpg",
      "/images/products/opero/screenshots/08.jpg",
    ],
  },
  {
    slug: "opero-online",
    iconUrl: "/images/products/opero-online.png",
    gradient: "bg-gradient-to-br from-teal-200 via-cyan-100 to-sky-100",
    platform: "web",
    webUrl: "https://operoonline.com/",
    signupUrl: "https://operoonline.com/kayit",
    screenshotOrientation: "landscape",
    screenshots: [
      "/images/products/opero-online/screenshots/01.jpg",
      "/images/products/opero-online/screenshots/02.jpg",
      "/images/products/opero-online/screenshots/03.jpg",
      "/images/products/opero-online/screenshots/04.jpg",
      "/images/products/opero-online/screenshots/05.jpg",
      "/images/products/opero-online/screenshots/06.jpg",
      "/images/products/opero-online/screenshots/07.jpg",
    ],
  },
  {
    slug: "evocafe",
    iconUrl: "/images/products/evocafe.png",
    gradient: "bg-gradient-to-br from-orange-200 via-amber-100 to-rose-100",
    platform: "desktop",
  },
];

/** İşletmelere yönelik (masaüstü / web) ürünler; geri kalanlar mobil uygulamalar. */
export function isBusinessProduct(p: ProductMeta): boolean {
  return p.platform === "desktop" || p.platform === "web";
}

export function getProductMeta(slug: string): ProductMeta | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export const STORE_URLS: Record<ProductSlug, { ios?: string; android?: string }> = {
  acikeczane: {
    ios: "https://apps.apple.com/tr/app/acikeczane/id6760047566",
    android: "https://play.google.com/store/apps/details?id=com.yenererdolu.nobetcieczane",
  },
  sinavkocu: {
    ios: "https://apps.apple.com/tr/app/s%C4%B1nav-ko%C3%A7u-pomodoro-timer/id6761717241",
    android: "https://play.google.com/store/apps/details?id=com.bugalgo.sinavkocu",
  },
  lumnos: {
    android: "https://play.google.com/store/apps/details?id=com.bugalgo.lumnos",
  },
  // Opero bir Windows masaüstü uygulamasıdır; mağaza linki yoktur (demo/iletişim CTA kullanılır).
  opero: {},
  // Opero Online tarayıcıdan çalışan bir web uygulamasıdır (operoonline.com); mağaza linki yoktur.
  "opero-online": {},
  // EvoCafe bir Windows/macOS masaüstü POS uygulamasıdır; mağaza linki yoktur (demo/iletişim CTA kullanılır).
  evocafe: {},
};
