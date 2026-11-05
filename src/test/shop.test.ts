import { describe, expect, it } from "vitest";
import { filterShopProducts, productPurchase, shopProducts, fixServices, shopEmail, withShopProductFields } from "@/lib/shop";

describe("preserved shop rules", () => {
  it("preserves every product price and its individual checkout", () => {
    expect(shopProducts.map(({ name, price, paymentUrl }) => ({ name, price, paymentUrl }))).toEqual([
      { name: "Starter Business Theme", price: "$49", paymentUrl: "https://www.tabedge.com/pay/JU7jE4Ao1EwTxaoUhPDY" },
      { name: "Gutenberg Block Pack", price: "$29", paymentUrl: undefined },
      { name: "WooCommerce Quick View", price: "$29", paymentUrl: "https://www.tabedge.com/pay/kGH03sq1yGnjqKx28aFc" },
      { name: "Shopify Landing Sections", price: "$39", paymentUrl: "https://www.tabedge.com/pay/c8lWwKY7Fdg6xaKg8HOO" },
    ]);
  });
  it("preserves service prices and checkout links", () => {
    expect(fixServices.map(({ price, paymentUrl }) => [price, paymentUrl])).toEqual([
      ["from $79", "https://www.tabedge.com/pay/zIilraiELiMgsZcwNM2V"],
      ["from $97", "https://www.tabedge.com/pay/IYtJYqYtZIvi1iGnTCUU"],
      ["from $59", "https://www.tabedge.com/pay/cPgUsYrq3P7cL1xl5xQM"],
    ]);
  });
  it("only enables checkout for available products with a payment link", () => {
    const product = shopProducts[0];
    if (!product) throw new Error("Expected original product");
    expect(productPurchase(product)).toEqual({ href: product.paymentUrl, checkout: true });
    expect(productPurchase({ ...product, status: "Coming soon" }).checkout).toBe(false);
    const { paymentUrl: _paymentUrl, ...withoutCheckout } = product;
    expect(productPurchase(withoutCheckout).href).toContain(`mailto:${shopEmail}`);
    expect(shopEmail).toBe("najninkamalrimi@gmail.com");
  });
  it("adds blank optional fields without replacing stored product values", () => {
    const original = { name: "Existing product", price: "$18", license: "Original terms", previewImage: "existing.webp", extra: "retained" };
    expect(withShopProductFields(original)).toEqual({ ...original, demoUrl: "", requirements: "", support: "", delivery: "" });
    expect(original).not.toHaveProperty("demoUrl");
  });
  it("keeps absent screenshot, demo, license, support, and delivery values blank", () => {
    for (const product of shopProducts) {
      expect([product.previewImage, product.demoUrl, product.requirements, product.license, product.support, product.delivery]).toEqual(["", "", "", "", "", ""]);
    }
  });
  it("filters categories and searches product names without case sensitivity", () => {
    expect(filterShopProducts(shopProducts, "WordPress Plugin", "").map(p => p.slug)).toEqual(["gutenberg-block-pack", "woocommerce-quick-view"]);
    expect(filterShopProducts(shopProducts, "All products", "  STARTER  ").map(p => p.slug)).toEqual(["starter-business-theme"]);
    expect(filterShopProducts(shopProducts, "Shopify Section", "starter")).toEqual([]);
  });
});