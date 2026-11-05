import { useState } from "react";
import {
  ArrowUpRight,
  Blocks,
  Check,
  ExternalLink,
  ImageIcon,
  LayoutTemplate,
  Search,
  ShoppingBag,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { filterShopProducts, productPurchase, type ShopProduct } from "@/lib/shop";
import { Button } from "@/components/ui/button";

const filters = ["All products", "WordPress Theme", "WordPress Plugin", "Shopify Section"];
const labels = ["All Products", "WordPress Themes", "Plugins", "Shopify Sections"];
const icons = {
  "WordPress Theme": LayoutTemplate,
  "WordPress Plugin": Blocks,
  "Shopify Section": ShoppingBag,
};
function ProductCover({ product }: { product: ShopProduct }) {
  const Icon = icons[product.category] ?? LayoutTemplate;
  const [failedImage, setFailedImage] = useState<string>();
  return (
    <div
      className={`shop-cover shop-cover-${product.category === "WordPress Theme" ? "theme" : product.category === "WordPress Plugin" ? "plugin" : "section"}`}
    >
      {product.previewImage && failedImage !== product.previewImage ? (
        <img
          src={product.previewImage}
          alt={`${product.name} preview`}
          loading="lazy"
          onError={() => setFailedImage(product.previewImage)}
          className="h-full w-full object-contain"
        />
      ) : (
        <div className="shop-cover-fallback">
          <div className="shop-cover-icon">
            <Icon size={38} strokeWidth={1.25} />
          </div>
          <span>{product.category}</span>
          <small>
            <ImageIcon size={12} /> Screenshot to be added
          </small>
        </div>
      )}
    </div>
  );
}
function PurchaseLink({ product }: { product: ShopProduct }) {
  const { href, checkout: canBuy } = productPurchase(product);
  return (
    <Button asChild className="h-auto whitespace-normal">
    <a
      href={href}
      {...(canBuy ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="btn-primary inline-flex items-center justify-center gap-2 px-5 py-3 text-sm"
    >
      {canBuy
        ? "Buy now"
        : product.status === "Available"
          ? "Ask to purchase"
          : "Ask about availability"}
      <ArrowUpRight size={16} />
    </a>
    </Button>
  );
}
export function ShopCatalog({ products }: { products: ShopProduct[] }) {
  const [filter, setFilter] = useState("All products");
  const [query, setQuery] = useState("");
  const visible = filterShopProducts(products, filter, query);
  return (
    <section id="products" className="mx-auto max-w-6xl scroll-mt-8 px-6 py-16">
      <div className="shop-section-heading">
        <div>
          <p className="shop-eyebrow">THE COLLECTION</p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight">
            A starting point for your next project.
          </h2>
          <p className="mt-3 text-sm text-muted-foreground">
            Explore the products, see what’s included, and choose what fits.
          </p>
        </div>
        <span className="shop-count">{products.length} products</span>
      </div>
      <div className="shop-toolbar">
        <div className="shop-filters" aria-label="Filter products">
          {filters.map((value, i) => (
            <Button variant="ghost"
              type="button"
              key={value}
              onClick={() => setFilter(value)}
              aria-pressed={filter === value}
              className={filter === value ? "is-active" : ""}
            >
              {labels[i]}
            </Button>
          ))}
        </div>
        <label className="shop-search">
          <Search size={16} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products"
            aria-label="Search products"
          />
        </label>
      </div>
      <p className="sr-only" role="status">
        {visible.length} products found
      </p>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((product) => (
          <article key={product.slug} className="shop-product-card">
            <ProductCover product={product} />
            <div className="flex flex-1 flex-col p-6">
              <div className="flex items-center justify-between gap-2">
                <p className="shop-eyebrow">{product.category}</p>
                {product.status !== "Available" && (
                  <span className="text-xs text-muted-foreground">{product.status}</span>
                )}
              </div>
              <h3 className="mt-3 font-display text-xl font-bold">{product.name}</h3>
              <p className="mt-2 mb-6 text-sm leading-relaxed text-muted-foreground">
                {product.tagline}
              </p>
              <div className="mt-auto flex items-end justify-between gap-3 border-t border-border pt-5">
                <span className="font-display text-2xl font-bold">{product.price}</span>
                <span className="text-xs text-muted-foreground">
                  {product.demoUrl ? "Live demo available" : "Demo not added"}
                </span>
              </div>
              <div className="mt-5 grid grid-cols-2 gap-2">
                {product.demoUrl ? (
                  <a
                    href={product.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shop-secondary"
                  >
                    Live demo <ExternalLink size={14} />
                  </a>
                ) : (
                  <span className="shop-secondary opacity-50" aria-disabled="true">
                    Demo not added
                  </span>
                )}
                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="ghost"
                      type="button"
                      className="shop-secondary shop-details-button"
                      aria-label={`View details for ${product.name}`}
                    >
                      View details <ArrowUpRight size={14} />
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="shop-dialog max-h-[90dvh] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto rounded-lg p-6 sm:p-8">
                    <p className="shop-eyebrow">{product.category}</p>
                    <DialogTitle className="pr-5 font-display text-2xl leading-tight">
                      {product.name}
                    </DialogTitle>
                    <DialogDescription>{product.description}</DialogDescription>
                    <ProductCover product={product} />
                    <h4 className="font-semibold">What’s included</h4>
                    <ul className="space-y-2">
                      {product.includes.map((item) => (
                        <li key={item} className="flex gap-2 text-sm text-muted-foreground">
                          <Check size={16} className="mt-0.5 shrink-0 text-primary" />
                          {item}
                        </li>
                      ))}
                    </ul>
                    {(
                      [
                        ["Requirements", product.requirements],
                        ["License", product.license],
                        ["Support & updates", product.support],
                        ["Delivery", product.delivery],
                      ] as const
                    ).map(([heading, value]) =>
                      (
                        <div key={heading}>
                          <h4 className="font-semibold">{heading}</h4>
                          <p className="mt-2 text-sm text-muted-foreground">{value || "Not listed — please ask before purchasing."}</p>
                        </div>
                      ),
                    )}
                    <p className="rounded-lg border border-border p-4 text-sm text-muted-foreground">
                      Check requirements, licensing, delivery, and support before purchasing. If
                      these details aren’t listed, please ask first.
                    </p>
                    <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">
                      <span className="font-display text-3xl font-bold">{product.price}</span>
                      <div className="flex flex-wrap gap-2">
                        {product.demoUrl && (
                          <a
                            href={product.demoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="shop-secondary"
                          >
                            Live demo <ExternalLink size={14} />
                          </a>
                        )}
                        <PurchaseLink product={product} />
                      </div>
                    </div>

                  </DialogContent>
                </Dialog>
              </div>
            </div>
          </article>
        ))}
      </div>
      {!visible.length && (
        <div className="rounded-lg border border-dashed border-border px-6 py-16 text-center">
          <h3 className="text-lg font-semibold">No products found</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Try a different search or browse the full collection.
          </p>
          <Button variant="ghost"
            type="button"
            className="shop-secondary mx-auto mt-5"
            onClick={() => {
              setFilter("All products");
              setQuery("");
            }}
          >
            Show all products
          </Button>
        </div>
      )}
    </section>
  );
}
