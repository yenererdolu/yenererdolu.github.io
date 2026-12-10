import { useT } from "@/i18n/LanguageProvider";
import { AppShell } from "@/components/site/AppShell";
import { AppGrid } from "@/components/site/AppGrid";
import { ValuesList } from "@/components/site/ValuesList";
import { StoreBadges } from "@/components/site/StoreBadges";

function HomeContent() {
  const t = useT();

  return (
    <>
      <section className="px-6 pt-14 pb-14 text-center sm:pt-20">
        <h1 className="mx-auto max-w-[22ch] text-[34px] font-extrabold leading-[1.05] tracking-[-0.03em] text-balance sm:text-5xl lg:text-[56px]">
          {t.home.slogan}
        </h1>
        <p className="mx-auto mt-5 max-w-[44ch] text-lg text-muted-foreground sm:text-[19px]">{t.home.intro}</p>
      </section>

      <section className="mx-auto max-w-[1120px] px-5 pb-24 sm:px-8" aria-label={t.products.title}>
        <AppGrid />
      </section>

      <section className="bg-card">
        <div className="mx-auto grid max-w-[1120px] items-center gap-12 px-5 py-20 sm:px-8 md:grid-cols-[1fr_300px] md:gap-20">
          <div>
            <h2 className="max-w-[16ch] text-[30px] font-extrabold leading-[1.08] tracking-[-0.025em] sm:text-[44px]">
              {t.home.spotTitle}
            </h2>
            <p className="mt-4 max-w-[46ch] text-lg text-muted-foreground">{t.home.spotText}</p>
            <ul className="mt-5 list-disc space-y-1.5 pl-5 text-base">
              {t.home.spotPoints.map((pt) => (
                <li key={pt}>{pt}</li>
              ))}
            </ul>
            <div className="mt-7 flex flex-wrap gap-2.5">
              <StoreBadges slug="acikeczane" />
              <a
                href="/products/acikeczane/"
                className="inline-block rounded-[10px] bg-background px-5 py-3 text-[15px] font-medium transition-colors hover:bg-muted"
              >
                {t.home.spotMore}
              </a>
            </div>
          </div>
          <img
            src="/images/products/acikeczane/screenshots/01.jpeg"
            alt={t.home.spotImageAlt}
            width={300}
            height={649}
            loading="lazy"
            className="mx-auto w-full max-w-[280px] rounded-[28px] md:max-w-none"
          />
        </div>
      </section>

      <section className="mx-auto max-w-[1120px] px-5 py-20 sm:px-8">
        <h2 className="text-[28px] font-extrabold tracking-[-0.025em] sm:text-[38px]">{t.values.title}</h2>
        <p className="mt-1.5 text-[17px] text-muted-foreground">{t.values.subtitle}</p>
        <div className="mt-10">
          <ValuesList />
        </div>
      </section>
    </>
  );
}

export function HomePage() {
  return (
    <AppShell>
      <HomeContent />
    </AppShell>
  );
}
