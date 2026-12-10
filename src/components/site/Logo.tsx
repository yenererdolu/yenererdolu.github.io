/** Bugalgo logosu: kırmızı kare içinde "B" ve yanında isim. */
export function Logo() {
  return (
    <a href="/" className="flex items-center gap-2.5 text-[20px] font-extrabold tracking-tight text-foreground">
      <span
        aria-hidden
        className="bg-logo flex h-8 w-8 items-center justify-center rounded-[9px] text-[17px] font-extrabold text-white"
      >
        B
      </span>
      Bugalgo
    </a>
  );
}
