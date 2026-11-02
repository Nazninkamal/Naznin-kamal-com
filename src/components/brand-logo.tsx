/**
 * The site's brand lockup: the mark plus the name.
 * Presentational only — wrap it in a Link/anchor so each page keeps its own routing.
 *
 * The mark is served from the site's own files (public/brand-mark.png) rather than
 * CDN storage, so it renders on every host the site is deployed to.
 */
export function BrandLogo({
  markClassName = "size-8",
  textClassName = "text-lg",
}: {
  markClassName?: string;
  textClassName?: string;
}) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <img
        src="/brand-mark.png"
        alt=""
        aria-hidden="true"
        width={256}
        height={256}
        className={`${markClassName} shrink-0 object-contain`}
      />
      <span className={`font-display font-bold tracking-tight ${textClassName}`}>
        Naznin <span className="text-primary">Kamal</span>
      </span>
    </span>
  );
}
