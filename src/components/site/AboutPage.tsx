import { useT } from "@/i18n/LanguageProvider";
import { AppShell } from "@/components/site/AppShell";
import { ValuesList } from "@/components/site/ValuesList";

function AboutContent() {
  const t = useT();
  return (
    <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
      <section className="pt-14 pb-16 sm:pt-20">
        <h1 className="text-4xl font-extrabold tracking-[-0.03em] sm:text-5xl">{t.about.title}</h1>
        <p className="mt-4 max-w-[44ch] text-xl text-muted-foreground">{t.about.subtitle}</p>
        <div className="mt-10 max-w-[62ch] space-y-5 text-lg">
          {t.about.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </section>

      <section className="border-t border-border pt-16 pb-24">
        <h2 className="text-[28px] font-extrabold tracking-[-0.025em] sm:text-[38px]">{t.values.title}</h2>
        <p className="mt-1.5 text-[17px] text-muted-foreground">{t.values.subtitle}</p>
        <div className="mt-10">
          <ValuesList />
        </div>
      </section>
    </div>
  );
}

export function AboutPage() {
  return (
    <AppShell>
      <AboutContent />
    </AppShell>
  );
}
