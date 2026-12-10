import { Check, ExternalLink } from "lucide-react";
import { useT } from "@/i18n/LanguageProvider";
import { getProductMeta, type ProductSlug } from "@/lib/products";
import { StoreBadges } from "@/components/site/StoreBadges";
import { AppShell } from "@/components/site/AppShell";
import { AppGrid } from "@/components/site/AppGrid";
import { ScreenshotGallery } from "@/components/site/ScreenshotGallery";
import { YoutubeVideo } from "@/components/site/YoutubeVideo";

type Props = {
  slug: ProductSlug;
};

const btn = "inline-block rounded-[10px] px-5 py-3 text-[15px] font-medium transition-colors";

function SectionTitle({ children }: { children: React.ReactNode }) {
  return <h2 className="text-[26px] font-extrabold tracking-[-0.02em] sm:text-[30px]">{children}</h2>;
}

function ProductDetailContent({ slug }: Props) {
  const t = useT();
  const meta = getProductMeta(slug)!;
  const data = t.products[slug];
  const modules = "modules" in data ? data.modules : undefined;
  const audiences = "audiences" in data ? data.audiences : undefined;

  const legal = [
    { label: t.common.support, href: `/products/${slug}/support/` },
    { label: t.common.privacyPolicy, href: `/products/${slug}/privacy/` },
    { label: t.common.termsOfUse, href: `/products/${slug}/terms/` },
    ...(slug === "lumnos" ? [{ label: t.common.deleteAccount, href: `/products/lumnos/account-deletion/` }] : []),
  ];

  return (
    <>
      <nav aria-label="breadcrumb" className="mx-auto max-w-[1120px] px-5 pt-6 text-sm text-muted-foreground sm:px-8">
        <a href="/products/" className="hover:text-foreground hover:underline">{t.nav.products}</a>
        <span className="mx-2" aria-hidden>/</span>
        <span className="text-foreground">{data.name}</span>
      </nav>

      <section className="px-6 pt-12 pb-16 text-center sm:pt-16">
        <img
          src={meta.iconUrl}
          alt=""
          width={144}
          height={144}
          className="mx-auto h-28 w-28 rounded-[26px] bg-white sm:h-36 sm:w-36 sm:rounded-[32px]"
        />
        <h1 className="mt-6 text-4xl font-extrabold tracking-[-0.03em] sm:text-5xl">{data.name}</h1>
        <p className="mt-2 text-[15px] font-medium text-primary">{t.apps[slug].platform}</p>
        <p className="mx-auto mt-5 max-w-[58ch] text-lg text-muted-foreground text-pretty">{data.long}</p>

        <div className="mt-8 flex flex-col items-center gap-3">
          {meta.platform === "web" ? (
            <>
              <div className="flex flex-wrap justify-center gap-2.5">
                <a href={meta.signupUrl ?? meta.webUrl} target="_blank" rel="noopener" className={`${btn} bg-foreground text-white hover:bg-black`}>
                  {t.common.tryFree}
                </a>
                <a href="/contact/" className={`${btn} bg-card hover:bg-muted`}>
                  {t.common.requestDemo}
                </a>
              </div>
              <p className="text-sm text-muted-foreground">{t.common.trialNote}</p>
              {meta.webUrl && (
                <a href={meta.webUrl} target="_blank" rel="noopener" className="inline-flex items-center gap-1 text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline">
                  {meta.webUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                </a>
              )}
            </>
          ) : meta.platform === "desktop" ? (
            <a href="/contact/" className={`${btn} bg-foreground text-white hover:bg-black`}>
              {t.common.requestDemo}
            </a>
          ) : (
            <StoreBadges slug={slug} className="justify-center" />
          )}
        </div>
      </section>

      {meta.screenshots && meta.screenshots.length > 0 && (
        <section className="bg-card py-14" aria-label={t.common.screenshots}>
          <ScreenshotGallery
            screenshots={meta.screenshots}
            productName={data.name}
            orientation={meta.screenshotOrientation}
          />
        </section>
      )}

      <div className="mx-auto max-w-[1120px] space-y-20 px-5 py-20 sm:px-8">
        {modules && modules.length > 0 && (
          <section>
            <SectionTitle>{t.common.modules}</SectionTitle>
            <ul className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {modules.map((m) => (
                <li key={m.title} className="border-t-[3px] border-primary pt-4">
                  <h3 className="text-[19px] font-bold">{m.title}</h3>
                  <p className="mt-2 text-base text-muted-foreground">{m.desc}</p>
                </li>
              ))}
            </ul>
          </section>
        )}

        {audiences && audiences.length > 0 && (
          <section>
            <SectionTitle>{t.common.whoIsItFor}</SectionTitle>
            <ul className="mt-6 flex flex-wrap gap-2">
              {audiences.map((a) => (
                <li key={a} className="rounded-lg bg-card px-4 py-2 text-[15px]">{a}</li>
              ))}
            </ul>
          </section>
        )}

        <section>
          <SectionTitle>{t.common.highlights}</SectionTitle>
          <ul className="mt-6 grid gap-x-10 gap-y-3 sm:grid-cols-2">
            {data.features.map((f) => (
              <li key={f} className="flex items-start gap-3 text-base">
                <Check className="mt-1 h-4 w-4 flex-none text-primary" aria-hidden />
                <span>{f}</span>
              </li>
            ))}
          </ul>
        </section>

        {(meta.youtubeVideoId || meta.videoUrl) && (
          <section>
            <SectionTitle>{t.common.demoVideo}</SectionTitle>
            <div className="mt-6">
              {meta.youtubeVideoId ? (
                <YoutubeVideo videoId={meta.youtubeVideoId} title={`${data.name} ${t.common.demoVideo}`} />
              ) : (
                <div className="mx-auto w-full max-w-sm overflow-hidden rounded-2xl">
                  <video src={meta.videoUrl} controls playsInline preload="metadata" className="h-full w-full" />
                </div>
              )}
            </div>
          </section>
        )}

        <section>
          <SectionTitle>{t.common.legalAndSupport}</SectionTitle>
          <ul className="mt-6 flex flex-wrap gap-x-8 gap-y-3 text-[17px] font-medium">
            {legal.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="underline decoration-border decoration-2 underline-offset-4 hover:decoration-primary">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="border-t border-border">
        <div className="mx-auto max-w-[1120px] px-5 py-20 sm:px-8">
          <SectionTitle>{t.common.otherProducts}</SectionTitle>
          <div className="mt-8">
            <AppGrid exclude={slug} size="sm" />
          </div>
        </div>
      </section>
    </>
  );
}

export function ProductDetailPage({ slug }: Props) {
  return (
    <AppShell>
      <ProductDetailContent slug={slug} />
    </AppShell>
  );
}
