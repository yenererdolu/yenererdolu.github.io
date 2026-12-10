type Props = {
  screenshots: string[];
  productName: string;
  orientation?: "portrait" | "landscape";
};

/** Uygulamanın gerçek ekran görüntüleri, yana kaydırılabilir şerit. */
export function ScreenshotGallery({ screenshots, productName, orientation = "portrait" }: Props) {
  if (!screenshots.length) return null;
  const landscape = orientation === "landscape";

  return (
    <div
      className="flex snap-x gap-5 overflow-x-auto px-5 pb-2 sm:px-8 [scrollbar-width:thin]"
      tabIndex={0}
      aria-label={productName}
    >
      {screenshots.map((src, i) => (
        <img
          key={src}
          src={src}
          alt={`${productName} ${i + 1}`}
          loading={i < 3 ? "eager" : "lazy"}
          decoding="async"
          className={`flex-none snap-start rounded-[18px] bg-background object-cover ${
            landscape ? "h-[260px] w-auto sm:h-[380px]" : "h-[420px] w-auto sm:h-[480px]"
          }`}
        />
      ))}
    </div>
  );
}
