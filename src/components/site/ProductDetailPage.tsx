import { Check, ArrowLeft, LifeBuoy, Shield, FileText, UserX, ArrowRight, Monitor, Globe, ExternalLink } from "lucide-react";
import { useT } from "@/i18n/LanguageProvider";
import { getProductMeta, PRODUCTS, type ProductSlug } from "@/lib/products";
import { StoreBadges } from "@/components/site/StoreBadges";
import { ProductCard } from "@/components/site/ProductCard";
import { AppShell } from "@/components/site/AppShell";
import { ScreenshotGallery } from "@/components/site/ScreenshotGallery";
import { YoutubeVideo } from "@/components/site/YoutubeVideo";

type Props = {
  slug: ProductSlug;
};

function ProductDetailContent({ slug }: Props) {
  const t = useT();
  const meta = getProductMeta(slug)!;
  const data = t.products[slug as ProductSlug];
  const others = PRODUCTS.filter((p) => p.slug !== slug);
  // Opsiyonel zengin içerik (şimdilik yalnız Opero): modül kartları ve hedef sektörler.
  const modules = "modules" in data ? data.modules : undefined;
  const audiences = "audiences" in data ? data.audiences : undefined;

  return (
    <div className="px-4 py-12 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <a
          href="/products/"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" /> {t.nav.products}
        </a>

        <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <div className="flex items-center gap-4">
              <img
                src={meta.iconUrl}
                alt={`${data.name} app icon`}
                width={96}
                height={96}
                className="h-24 w-24 rounded-3xl shadow-xl object-cover md:h-32 md:w-32"
              />
              <div>
                <span className="inline-flex items-center rounded-full border border-border bg-card/70 px-3 py-1 text-xs font-medium text-muted-foreground backdrop-blur">
                  {data.tag}
                </span>
                <h1 className="mt-2 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
                  {data.name}
                </h1>
              </div>
            </div>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
              {data.long}
            </p>
            <div className="mt-8">
              {meta.platform === "web" ? (
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={meta.signupUrl ?? meta.webUrl}
                      target="_blank"
                      rel="noopener"
                      className="group inline-flex items-center gap-2 rounded-xl bg-gradient-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-elegant transition-transform hover:-translate-y-0.5"
                    >
                      {t.common.tryFree}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </a>
                    <a
                      href="/contact/"
                      className="inline-flex items-center gap-2 rounded-xl border border-border bg-card/80 px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-card"
                    >
                      {t.common.requestDemo}
                    </a>
                  </div>
                  <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5">
                      <Globe className="h-4 w-4 text-foreground" aria-hidden />
                      {t.common.webApp}
                    </span>
                    {meta.webUrl && (
                      <a
                        href={meta.webUrl}
                        target="_blank"
                        rel="noopener"
                        className="inline-flex items-center gap-1 underline-offset-4 hover:text-foreground hover:underline"
                      >
                        {meta.webUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                      </a>
                    )}
                  </div>
                  <p className="mt-2 text-xs text-muted-foreground">{t.common.trialNote}</p>
                </div>
              ) : meta.platform === "desktop" ? (
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href="/contact/"
                    className="group inline-flex items-center gap-2 rounded-xl bg-gradient-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-elegant transition-transform hover:-translate-y-0.5"
                  >
                    {t.common.requestDemo}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </a>
                  <span className="inline-flex items-center gap-2 rounded-xl border border-border bg-card/80 px-4 py-3 text-sm font-medium text-muted-foreground">
                    <Monitor className="h-5 w-5 text-foreground" aria-hidden />
                    {t.common.desktopApp}
                  </span>
                </div>
              ) : (
                <StoreBadges slug={slug} />
              )}
            </div>
          </div>

          <div className={`relative aspect-square w-full overflow-hidden rounded-3xl shadow-elegant ${meta.gradient}`}>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.5),transparent_60%)]" />
            <div className="absolute inset-0 flex items-center justify-center">
              <img
                src={meta.iconUrl}
                alt={`${data.name} app icon`}
                width={160}
                height={160}
                className="h-32 w-32 rounded-3xl shadow-elegant object-cover md:h-40 md:w-40"
              />
            </div>
          </div>
        </div>

        {modules && modules.length > 0 && (
          <div className="mt-20">
            <h2 className="text-2xl font-bold tracking-tight text-foreground">
              {t.common.modules}
            </h2>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {modules.map((m) => (
                <div key={m.title} className="glass-panel rounded-2xl p-6 shadow-soft">
                  <h3 className="text-lg font-semibold text-foreground">{m.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{m.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {audiences && audiences.length > 0 && (
          <div className="mt-20">
            <h2 className="text-2xl font-bold tracking-tight text-foreground">
              {t.common.whoIsItFor}
            </h2>
            <div className="mt-6 flex flex-wrap gap-2">
              {audiences.map((a) => (
                <span
                  key={a}
                  className="inline-flex items-center rounded-full border border-border bg-card/70 px-4 py-2 text-sm text-foreground backdrop-blur"
                >
                  {a}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="mt-20">
          <h2 className="text-2xl font-bold tracking-tight text-foreground">
            {modules ? t.common.highlights : t.values.title}
          </h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {data.features.map((f) => (
              <li
                key={f}
                className="glass-panel flex items-start gap-3 rounded-xl p-4 shadow-soft"
              >
                <span className="mt-0.5 flex h-6 w-6 flex-none items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Check className="h-3.5 w-3.5" />
                </span>
                <span className="text-sm text-foreground">{f}</span>
              </li>
            ))}
          </ul>
        </div>

        {(meta.youtubeVideoId || meta.videoUrl) && (
          <div className="mt-20">
            <h2 className="mb-6 text-2xl font-bold tracking-tight text-foreground">
              {t.common.demoVideo}
            </h2>
            {meta.youtubeVideoId ? (
              <YoutubeVideo
                videoId={meta.youtubeVideoId}
                title={`${data.name} ${t.common.demoVideo}`}
              />
            ) : (
              <div className="relative mx-auto w-full max-w-sm overflow-hidden rounded-2xl shadow-elegant">
                <video
                  src={meta.videoUrl}
                  controls
                  playsInline
                  preload="metadata"
                  className="h-full w-full"
                />
              </div>
            )}
          </div>
        )}

        {meta.screenshots && meta.screenshots.length > 0 && (
          <div className="mt-20">
            <h2 className="mb-6 text-2xl font-bold tracking-tight text-foreground">
              {t.common.screenshots}
            </h2>
            <ScreenshotGallery
              screenshots={meta.screenshots}
              productName={data.name}
              gradient={meta.gradient}
              orientation={meta.screenshotOrientation}
            />
          </div>
        )}

        <div className="mt-20">
          <h2 className="mb-6 text-2xl font-bold tracking-tight text-foreground">
            {t.common.legalAndSupport}
          </h2>
          <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
            {[
              { label: t.common.support, href: `/products/${slug}/support/`, Icon: LifeBuoy },
              { label: t.common.privacyPolicy, href: `/products/${slug}/privacy/`, Icon: Shield },
              { label: t.common.termsOfUse, href: `/products/${slug}/terms/`, Icon: FileText },
              ...(slug === "lumnos"
                ? [{ label: t.common.deleteAccount, href: `/products/lumnos/account-deletion/`, Icon: UserX }]
                : []),
            ].map(({ label, href, Icon }) => (
              <a
                key={href}
                href={href}
                className="glass-panel group flex items-center gap-3 rounded-xl p-4 shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-elegant"
              >
                <span className="flex h-9 w-9 flex-none items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Icon className="h-4 w-4" />
                </span>
                <span className="flex-1 text-sm font-medium text-foreground">{label}</span>
                <ArrowRight className="h-4 w-4 flex-none text-muted-foreground transition-transform group-hover:translate-x-0.5" />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-24">
          <h2 className="mb-6 text-2xl font-bold tracking-tight text-foreground">
            {t.common.otherProducts}
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            {others.map((p) => {
              const od = t.products[p.slug];
              return (
                <ProductCard
                  key={p.slug}
                  slug={p.slug}
                  name={od.name}
                  tag={od.tag}
                  short={od.short}
                  iconUrl={p.iconUrl}
                  gradient={p.gradient}
                />
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProductDetailPage({ slug }: Props) {
  return (
    <AppShell>
      <ProductDetailContent slug={slug} />
    </AppShell>
  );
}
