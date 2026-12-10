import { useT } from "@/i18n/LanguageProvider";
import type { ProductSlug } from "@/lib/products";
import { STORE_URLS } from "@/lib/products";

type Props = {
  slug: ProductSlug;
  className?: string;
};

/** Bir uygulamanın gerçek App Store / Google Play linkleri. Linki olmayan mağaza gösterilmez. */
export function StoreBadges({ slug, className = "" }: Props) {
  const t = useT();
  const urls = STORE_URLS[slug];
  const links = [
    urls.ios && { href: urls.ios, label: t.store.appStore },
    urls.android && { href: urls.android, label: t.store.googlePlay },
  ].filter(Boolean) as { href: string; label: string }[];

  return (
    <div className={`flex flex-wrap gap-2.5 ${className}`}>
      {links.map((l) => (
        <a
          key={l.href}
          href={l.href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block rounded-[10px] bg-foreground px-5 py-3 text-[15px] font-medium text-white transition-colors hover:bg-black"
        >
          {l.label}
        </a>
      ))}
    </div>
  );
}
