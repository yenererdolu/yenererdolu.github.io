import { useT } from "@/i18n/LanguageProvider";

/** Dört değer: üstünde yeşil çizgi olan sade sütunlar. */
export function ValuesList({ columns = 4 }: { columns?: 2 | 4 }) {
  const t = useT();
  return (
    <ul className={`grid gap-8 sm:grid-cols-2 ${columns === 4 ? "lg:grid-cols-4 lg:gap-10" : ""}`}>
      {t.values.items.map((item) => (
        <li key={item.title} className="border-t-[3px] border-primary pt-4">
          <h3 className="text-[19px] font-bold">{item.title}</h3>
          <p className="mt-2 text-base text-muted-foreground">{item.desc}</p>
        </li>
      ))}
    </ul>
  );
}
