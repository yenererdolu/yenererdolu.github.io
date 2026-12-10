import { useT } from "@/i18n/LanguageProvider";
import { PRODUCTS, isBusinessProduct, type ProductMeta } from "@/lib/products";

function AppTile({ p }: { p: ProductMeta }) {
  const t = useT();
  const app = t.apps[p.slug];
  return (
    <li>
      <a href={`/products/${p.slug}/`} className="group flex flex-col items-center text-center">
        <img
          src={p.iconUrl}
          alt=""
          width={132}
          height={132}
          loading="lazy"
          className="h-[104px] w-[104px] rounded-[24px] bg-white sm:h-[132px] sm:w-[132px] sm:rounded-[30px]"
        />
        <span className="mt-4 text-[19px] font-bold decoration-2 underline-offset-4 group-hover:underline sm:text-[21px]">
          {t.products[p.slug].name}
        </span>
        <span className="mt-1 max-w-[28ch] text-base text-muted-foreground text-pretty">{app.line}</span>
        <span className="mt-2.5 text-[13px] font-medium text-primary">{app.platform}</span>
      </a>
    </li>
  );
}

/** Uygulama ikonları, "Telefonunuz için" ve "İşletmeniz için" diye iki sıra halinde. */
export function AppGrid({ exclude, size = "lg" }: { exclude?: string; size?: "lg" | "sm" }) {
  const t = useT();
  const list = PRODUCTS.filter((p) => p.slug !== exclude);

  // Küçük boy: gruplamadan tek sıra, sadece ikon ve isim (ürün sayfasının altındaki "diğer uygulamalar").
  if (size === "sm") {
    return (
      <ul className="grid grid-cols-3 gap-x-4 gap-y-8 sm:grid-cols-5">
        {list.map((p) => (
          <li key={p.slug}>
            <a href={`/products/${p.slug}/`} className="group flex flex-col items-center text-center">
              <img src={p.iconUrl} alt="" width={80} height={80} loading="lazy" className="h-20 w-20 rounded-[19px] bg-white" />
              <span className="mt-3 font-bold decoration-2 underline-offset-4 group-hover:underline">{t.products[p.slug].name}</span>
              <span className="mt-0.5 text-[13px] text-muted-foreground">{t.apps[p.slug].platform}</span>
            </a>
          </li>
        ))}
      </ul>
    );
  }
  const rows = [
    { title: t.home.forPhone, items: list.filter((p) => !isBusinessProduct(p)) },
    { title: t.home.forBusiness, items: list.filter(isBusinessProduct) },
  ].filter((r) => r.items.length > 0);

  return (
    <div className="space-y-14">
      {rows.map((row) => (
        <div key={row.title}>
          <h2 className="border-b border-border pb-3.5 text-[15px] font-medium text-muted-foreground">{row.title}</h2>
          <ul className="mt-9 grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-3 sm:gap-6">
            {row.items.map((p) => (
              <AppTile key={p.slug} p={p} />
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
