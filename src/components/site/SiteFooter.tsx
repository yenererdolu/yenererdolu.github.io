import { useT } from "@/i18n/LanguageProvider";
import { PRODUCTS, isBusinessProduct } from "@/lib/products";
import { Logo } from "@/components/site/Logo";

export function SiteFooter() {
  const t = useT();
  const year = new Date().getFullYear();
  const groups = [
    { title: t.home.forPhone, items: PRODUCTS.filter((p) => !isBusinessProduct(p)) },
    { title: t.home.forBusiness, items: PRODUCTS.filter(isBusinessProduct) },
  ];

  return (
    <footer className="border-t border-border">
      <div className="mx-auto grid max-w-[1120px] gap-10 px-5 pt-12 pb-10 text-[15px] text-muted-foreground sm:px-8 md:grid-cols-[2fr_1fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-3">{t.contact.location}</p>
        </div>
        {groups.map((g) => (
          <div key={g.title}>
            <h2 className="mb-3 text-[15px] font-bold text-foreground">{g.title}</h2>
            <ul className="space-y-1.5">
              {g.items.map((p) => (
                <li key={p.slug}>
                  <a href={`/products/${p.slug}/`} className="hover:text-foreground hover:underline">
                    {t.products[p.slug].name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div>
          <h2 className="mb-3 text-[15px] font-bold text-foreground">{t.footer.company}</h2>
          <ul className="space-y-1.5">
            <li><a href="/about/" className="hover:text-foreground hover:underline">{t.nav.about}</a></li>
            <li><a href="/contact/" className="hover:text-foreground hover:underline">{t.nav.contact}</a></li>
          </ul>
        </div>
      </div>
      <div className="mx-auto max-w-[1120px] px-5 pb-10 text-sm text-muted-foreground sm:px-8">
        © {year} Bugalgo. {t.footer.rights}
      </div>
    </footer>
  );
}
