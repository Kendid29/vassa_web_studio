import { formatRupiah, type Package } from "@/data/pricing";

export interface ServiceCardProps {
  pkg: Package;
  maxFeatures?: number;
  showIntroPrice?: boolean;
  showLimits?: boolean;
  layout?: "vertical" | "wide";
}

export function ServiceCard({
  pkg,
  maxFeatures,
  showIntroPrice = false,
  showLimits = false,
  layout = "vertical",
}: ServiceCardProps) {
  const displayedFeatures =
    typeof maxFeatures === "number"
      ? pkg.features.slice(0, maxFeatures)
      : pkg.features;

  const isRecommended = Boolean(pkg.recommended);
  const hasIntroPrice = showIntroPrice && pkg.introPrice !== null;
  const periodSuffix = pkg.period ? ` ${pkg.period}` : "";

  const cardSurfaceClass = isRecommended
    ? "border-2 border-charcoal bg-warm-white shadow-sm"
    : "border border-charcoal/20 bg-soft-gray/50";

  const limitsSurfaceClass = isRecommended
    ? "border border-charcoal/15 bg-soft-gray"
    : "border border-charcoal/15 bg-warm-white";

  const priceBlock = (
    <div className="mt-4 border-b border-charcoal/15 pb-4">
      {hasIntroPrice && pkg.introPrice !== null ? (
        <div>
          <p className="font-dm-sans text-xs font-medium text-charcoal">
            Harga intro
          </p>
          <p className="font-sans text-2xl font-bold tracking-tight text-charcoal sm:text-3xl">
            {formatRupiah(pkg.introPrice)}
            {periodSuffix && (
              <span className="ml-1 font-dm-sans text-sm font-normal text-charcoal">
                {periodSuffix}
              </span>
            )}
          </p>
          <p className="mt-1 font-dm-sans text-xs text-charcoal">
            Harga normal:{" "}
            <span className="font-medium">
              {formatRupiah(pkg.normalPrice)}
              {periodSuffix}
            </span>
          </p>
        </div>
      ) : (
        <div>
          {pkg.priceNote && (
            <p className="font-dm-sans text-xs font-medium text-charcoal">
              {pkg.priceNote}
            </p>
          )}
          <p className="font-sans text-2xl font-bold tracking-tight text-charcoal sm:text-3xl">
            {formatRupiah(pkg.normalPrice)}
            {periodSuffix && (
              <span className="ml-1 font-dm-sans text-sm font-normal text-charcoal">
                {periodSuffix}
              </span>
            )}
          </p>
        </div>
      )}
    </div>
  );

  const featuresBlock = (
    <ul className="mt-4 space-y-2.5 font-dm-sans text-sm leading-relaxed text-charcoal">
      {displayedFeatures.map((feature) => (
        <li key={feature} className="flex items-start gap-2.5">
          <span
            aria-hidden="true"
            className="mt-2 h-1.5 w-1.5 shrink-0 bg-charcoal"
          />
          <span>{feature}</span>
        </li>
      ))}
    </ul>
  );

  const limitsBlock =
    showLimits && pkg.limits.length > 0 ? (
      <div className={`rounded-lg p-4 ${limitsSurfaceClass}`}>
        <p className="font-dm-sans text-xs font-semibold text-charcoal">
          Batasan dan ketentuan
        </p>
        <ul className="mt-2 space-y-1.5 font-dm-sans text-xs leading-relaxed text-charcoal">
          {pkg.limits.map((limit) => (
            <li key={limit} className="flex items-start gap-2">
              <span
                aria-hidden="true"
                className="mt-1.5 h-1 w-1 shrink-0 bg-charcoal"
              />
              <span>{limit}</span>
            </li>
          ))}
        </ul>
      </div>
    ) : null;

  if (layout === "wide") {
    return (
      <article
        className={`grid grid-cols-1 gap-6 rounded-xl p-6 md:grid-cols-12 md:items-start ${cardSurfaceClass}`}
      >
        <div className="md:col-span-7">
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-sans text-xl font-bold text-charcoal">
              {pkg.name}
            </h3>
            {isRecommended && (
              <span className="shrink-0 rounded-md border border-charcoal bg-vassa-yellow px-2.5 py-1 font-dm-sans text-xs font-semibold text-charcoal">
                Rekomendasi
              </span>
            )}
          </div>
          {priceBlock}
          {featuresBlock}
        </div>
        {limitsBlock && <div className="md:col-span-5">{limitsBlock}</div>}
      </article>
    );
  }

  return (
    <article
      className={`flex h-full flex-col justify-between rounded-xl p-6 ${cardSurfaceClass}`}
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-sans text-xl font-bold text-charcoal">
            {pkg.name}
          </h3>
          {isRecommended && (
            <span className="shrink-0 rounded-md border border-charcoal bg-vassa-yellow px-2.5 py-1 font-dm-sans text-xs font-semibold text-charcoal">
              Rekomendasi
            </span>
          )}
        </div>
        {priceBlock}
        {featuresBlock}
      </div>

      {limitsBlock && <div className="mt-6">{limitsBlock}</div>}
    </article>
  );
}
