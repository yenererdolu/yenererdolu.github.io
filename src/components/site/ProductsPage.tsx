import { useT } from "@/i18n/LanguageProvider";
import { AppShell } from "@/components/site/AppShell";
import { AppGrid } from "@/components/site/AppGrid";

function ProductsContent() {
  const t = useT();
  return (
    <>
      <section className="px-6 pt-14 pb-14 text-center sm:pt-20">
        <h1 className="text-4xl font-extrabold tracking-[-0.03em] sm:text-5xl">{t.products.title}</h1>
        <p className="mx-auto mt-4 max-w-[44ch] text-lg text-muted-foreground">{t.products.subtitle}</p>
      </section>
      <section className="mx-auto max-w-[1120px] px-5 pb-24 sm:px-8">
        <AppGrid />
      </section>
    </>
  );
}

export function ProductsPage() {
  return (
    <AppShell>
      <ProductsContent />
    </AppShell>
  );
}
