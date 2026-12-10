import { useState } from "react";
import { Menu, X } from "lucide-react";
import { useLanguage } from "@/i18n/LanguageProvider";
import { Logo } from "@/components/site/Logo";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "/products/", labelKey: "products" as const },
  { href: "/about/", labelKey: "about" as const },
  { href: "/contact/", labelKey: "contact" as const },
] as const;

function LangSwitch() {
  const { lang, setLang } = useLanguage();
  return (
    <div className="flex items-center gap-1 text-sm font-medium">
      {(["tr", "en"] as const).map((l, i) => (
        <span key={l} className="flex items-center gap-1">
          {i > 0 && <span className="text-border" aria-hidden>/</span>}
          <button
            type="button"
            onClick={() => setLang(l)}
            aria-pressed={lang === l}
            lang={l}
            className={cn(
              "rounded px-1 py-0.5 transition-colors",
              lang === l ? "text-foreground" : "text-muted-foreground hover:text-foreground"
            )}
          >
            {l.toUpperCase()}
          </button>
        </span>
      ))}
    </div>
  );
}

export function SiteHeader() {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-transparent bg-background/90 backdrop-blur-sm">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded focus:bg-card focus:px-3 focus:py-2">
        {t.nav.home}
      </a>
      <div className="mx-auto flex max-w-[1120px] items-center gap-8 px-5 py-5 sm:px-8">
        <Logo />
        <nav className="ml-auto hidden items-center gap-7 text-[15px] font-medium md:flex">
          {NAV_ITEMS.map((item) => (
            <a key={item.href} href={item.href} className="text-muted-foreground transition-colors hover:text-foreground">
              {t.nav[item.labelKey]}
            </a>
          ))}
        </nav>
        <div className="hidden md:block">
          <LangSwitch />
        </div>
        <button
          type="button"
          className="ml-auto inline-flex h-10 w-10 items-center justify-center rounded-lg text-foreground hover:bg-muted md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Menüyü kapat" : "Menüyü aç"}
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-border bg-background px-5 pb-5 md:hidden animate-fade-in">
          <nav className="flex flex-col py-2">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="py-3 text-lg font-medium text-foreground"
              >
                {t.nav[item.labelKey]}
              </a>
            ))}
          </nav>
          <LangSwitch />
        </div>
      )}
    </header>
  );
}
