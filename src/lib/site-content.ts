import { createServerFn } from "@tanstack/react-start";
import { queryOptions, useQuery } from "@tanstack/react-query";

// Editable content lives in one table as { key -> JSON }. Every page keeps its
// built-in content as a fallback, so a missing row or a backend hiccup never
// breaks the public site.
export type JsonValue = string | number | boolean | null | JsonValue[] | { [k: string]: JsonValue };
export type ContentMap = Record<string, JsonValue>;

export const getSiteContent = createServerFn({ method: "GET" }).handler(async (): Promise<ContentMap> => {
  try {
    const url = process.env["SUPABASE_URL"];
    const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
    if (!url || !key) return {};
    const res = await fetch(`${url.replace(/\/+$/, "")}/rest/v1/site_content?select=key,data`, {
      headers: { apikey: key, Accept: "application/json" },
    });
    if (!res.ok) {
      console.error(`site_content read failed [${res.status}]`);
      return {};
    }
    const rows = (await res.json()) as { key: string; data: JsonValue }[];
    return Object.fromEntries(rows.map((r) => [r.key, r.data]));
  } catch (error) {
    console.error("site_content read failed", error);
    return {};
  }
});

export const siteContentQuery = queryOptions({
  queryKey: ["site-content"],
  queryFn: () => getSiteContent(),
  staleTime: 60_000,
});

/** Read one editable block, falling back to the built-in content. */
export function useContent<T>(key: string, fallback: T): T {
  const { data } = useQuery(siteContentQuery);
  const value = data?.[key];
  return (value ?? fallback) as T;
}

export function pickContent<T>(map: ContentMap | undefined, key: string, fallback: T): T {
  return (map?.[key] ?? fallback) as T;
}

type PageKey = "home" | "caseStudies" | "shop";
type PageMeta = { title: string; description: string };

/** Page title/description from the editor, read from the root loader's content inside head(). */
export function pageMeta(
  matches: ReadonlyArray<{ routeId: string; loaderData?: unknown }>,
  page: PageKey,
  fallback: PageMeta,
): PageMeta {
  const content = matches.find((m) => m.routeId === "__root__")?.loaderData as ContentMap | undefined;
  const all = content?.["page_titles"] as Record<string, Partial<PageMeta>> | undefined;
  const p = all?.[page];
  return { title: p?.title || fallback.title, description: p?.description || fallback.description };
}
