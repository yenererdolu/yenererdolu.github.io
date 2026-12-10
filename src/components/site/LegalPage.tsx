import type { ReactNode } from "react";
import { AppShell } from "@/components/site/AppShell";

type BreadcrumbItem = {
  label: string;
  href?: string;
};

type Props = {
  title: string;
  date?: string;
  breadcrumbs: BreadcrumbItem[];
  productName?: string;
  productIconUrl?: string;
  children: ReactNode;
};

function LegalContent({ title, date, breadcrumbs, productName, productIconUrl, children }: Props) {
  return (
    <div className="mx-auto max-w-[1120px] px-5 pt-6 pb-24 sm:px-8">
      <nav aria-label="breadcrumb" className="flex flex-wrap items-center gap-x-2 text-sm text-muted-foreground">
        {breadcrumbs.map((crumb, i) => (
          <span key={i} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden>/</span>}
            {crumb.href ? (
              <a href={crumb.href} className="hover:text-foreground hover:underline">{crumb.label}</a>
            ) : (
              <span className="text-foreground">{crumb.label}</span>
            )}
          </span>
        ))}
      </nav>

      <article className="mx-auto mt-10 max-w-[760px] rounded-[20px] bg-card px-6 py-10 sm:px-12 sm:py-14">
        {productIconUrl && productName && (
          <div className="mb-6 flex items-center gap-3">
            <img src={productIconUrl} alt="" width={44} height={44} className="h-11 w-11 rounded-xl" />
            <span className="text-[17px] font-bold">{productName}</span>
          </div>
        )}
        <h1 className="text-3xl font-extrabold tracking-[-0.025em] text-balance sm:text-[38px] sm:leading-tight">{title}</h1>
        {date && <p className="mt-2 text-[15px] text-muted-foreground">{date}</p>}
        <div className="legal-content mt-8 space-y-4 text-[17px] leading-[1.65]">{children}</div>
      </article>
    </div>
  );
}

export function LegalPage(props: Props) {
  return (
    <AppShell>
      <LegalContent {...props} />
    </AppShell>
  );
}
