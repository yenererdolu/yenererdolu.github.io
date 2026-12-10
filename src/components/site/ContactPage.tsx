import { useState } from "react";
import { useT } from "@/i18n/LanguageProvider";
import { AppShell } from "@/components/site/AppShell";
import { SUPPORT_EMAIL, WEB3FORMS_ACCESS_KEY } from "@/lib/contact";

type SubmitStatus = "idle" | "sending" | "success" | "error";

function ContactContent() {
  const t = useT();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<SubmitStatus>("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      // FormData kullanıyoruz: "basit istek" olduğu için CORS preflight (OPTIONS)
      // tetiklenmez. JSON + application/json göndermek preflight'a yol açıyor ve
      // Web3Forms preflight'a CORS yanıtı döndürmediği için istek bloklanıyordu.
      const formData = new FormData();
      formData.append("access_key", WEB3FORMS_ACCESS_KEY);
      formData.append("subject", `[Bugalgo] ${name || "Yeni iletişim mesajı"}`);
      formData.append("from_name", name || "Bugalgo iletişim formu");
      formData.append("name", name);
      formData.append("email", email);
      formData.append("message", message);

      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (data.success) {
        setStatus("success");
        setName("");
        setEmail("");
        setMessage("");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="mx-auto max-w-[1120px] px-5 sm:px-8">
      <section className="grid gap-12 pt-14 pb-24 sm:pt-20 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
        <div>
          <h1 className="text-4xl font-extrabold tracking-[-0.03em] sm:text-5xl">{t.contact.title}</h1>
          <p className="mt-4 max-w-[36ch] text-lg text-muted-foreground">{t.contact.subtitle}</p>
          <dl className="mt-10 space-y-5 text-base">
            {SUPPORT_EMAIL && (
              <div>
                <dt className="text-sm text-muted-foreground">{t.contact.emailLabel}</dt>
                <dd><a href={`mailto:${SUPPORT_EMAIL}`} className="font-medium hover:underline">{SUPPORT_EMAIL}</a></dd>
              </div>
            )}
            <div>
              <dt className="text-sm text-muted-foreground">{t.contact.locationLabel}</dt>
              <dd className="font-medium">{t.contact.location}</dd>
            </div>
          </dl>
        </div>

        <form onSubmit={handleSubmit} className="rounded-[20px] bg-card p-6 sm:p-9">
          <div className="space-y-5">
            <div>
              <label htmlFor="name" className="mb-1.5 block text-[15px] font-medium">{t.contact.name}</label>
              <input id="name" name="name" type="text" autoComplete="name" required value={name} onChange={(e) => setName(e.target.value)} className="w-full rounded-[10px] border border-input bg-white px-4 py-3 text-base text-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/25" />
            </div>
            <div>
              <label htmlFor="email" className="mb-1.5 block text-[15px] font-medium">{t.contact.email}</label>
              <input id="email" name="email" type="email" autoComplete="email" spellCheck={false} required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full rounded-[10px] border border-input bg-white px-4 py-3 text-base text-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/25" />
            </div>
            <div>
              <label htmlFor="message" className="mb-1.5 block text-[15px] font-medium">{t.contact.message}</label>
              <textarea id="message" name="message" rows={6} required value={message} onChange={(e) => setMessage(e.target.value)} className="w-full rounded-[10px] border border-input bg-white px-4 py-3 text-base text-foreground outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/25 resize-y" />
            </div>
            <button
              type="submit"
              disabled={status === "sending"}
              className="w-full rounded-[10px] bg-foreground px-6 py-3.5 text-[15px] font-medium text-white transition-colors hover:bg-black disabled:cursor-not-allowed disabled:opacity-60"
            >
              {status === "sending" ? t.contact.sending : t.contact.send}
            </button>
            <div aria-live="polite">
              {status === "success" && <p className="text-[15px] font-medium text-primary">{t.contact.success}</p>}
              {status === "error" && <p className="text-[15px] font-medium text-destructive">{t.contact.error}</p>}
            </div>
          </div>
        </form>
      </section>
    </div>
  );
}

export function ContactPage() {
  return (
    <AppShell>
      <ContactContent />
    </AppShell>
  );
}
