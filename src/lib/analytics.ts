// GA4 tracking. Page views are sent manually on every route change (initial load
// included) with send_page_view disabled, so each view is counted exactly once.
// Never pass names, emails, phone numbers or message text to these helpers.

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const MEASUREMENT_ID = import.meta.env["VITE_LOVABLE_CONNECTOR_GOOGLE_ANALYTICS_API_KEY"] as string | undefined;
let initialized = false;

export function initAnalytics() {
  if (initialized || typeof window === "undefined" || !MEASUREMENT_ID) return;
  initialized = true;
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${MEASUREMENT_ID}`;
  document.head.appendChild(script);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params -- gtag.js needs the Arguments object
    window.dataLayer!.push(arguments);
  };
  window.gtag("set", "developer_id.dZjgwMW", true);
  window.gtag("js", new Date());
  window.gtag("config", MEASUREMENT_ID, { send_page_view: false });
  document.addEventListener("click", handleLinkClick, { capture: true });
}

export function trackPageView(path: string) {
  if (!initialized || !window.gtag) return;
  window.gtag("event", "page_view", {
    page_path: path,
    page_location: window.location.href,
    page_title: document.title,
  });
}

export function trackEvent(name: string, params: Record<string, string | number | boolean> = {}) {
  if (!initialized || !window.gtag) return;
  window.gtag("event", name, params);
}

/** Classifies an outbound link into a tracked event. Exported for tests. */
export function classifyLink(href: string): { event: string; params: Record<string, string> } | null {
  let url: URL;
  try {
    url = new URL(href, "https://nazninkamal.com");
  } catch {
    return null;
  }
  if (url.protocol === "mailto:") {
    const subject = url.searchParams.get("subject") ?? "";
    // Shop "request" links prefill an enquiry subject; plain mailto links are contact emails.
    if (subject) return { event: "enquiry_click", params: { link_type: "email_enquiry" } };
    return { event: "email_click", params: { link_type: "email" } };
  }
  if (url.hostname === "wa.me" || url.hostname.endsWith("whatsapp.com")) {
    return { event: "whatsapp_click", params: { link_type: "whatsapp" } };
  }
  if (url.hostname.endsWith("tabedge.com") && url.pathname.startsWith("/pay/")) {
    // A click only — not a completed purchase.
    return { event: "begin_checkout_click", params: { link_type: "checkout", checkout_id: url.pathname.split("/").pop() ?? "" } };
  }
  return null;
}

function handleLinkClick(e: MouseEvent) {
  const link = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
  if (!link) return;
  const hit = classifyLink(link.getAttribute("href") ?? "");
  if (hit) trackEvent(hit.event, { ...hit.params, page_path: window.location.pathname });
}
