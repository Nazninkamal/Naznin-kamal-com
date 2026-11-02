import { createFileRoute } from "@tanstack/react-router";
import { getRouterInstance } from "@tanstack/react-start";
import { isSitemapRouteIncluded, sitemapPathForLocation, sitemapStaticPaths, sitemapXML, type SitemapEntry } from "@/lib/sitemap";
import { projects } from "@/lib/projects";
import { serviceGroups } from "@/components/services-offered";

const BASE_URL = "https://www.nazninkamal.com";

export const Route = createFileRoute("/sitemap.xml")({
  staticData: { sitemap: false },
  server: {
    handlers: {
      GET: async () => {
        const router = await getRouterInstance();
        const entries: SitemapEntry[] = sitemapStaticPaths(router).map((path) => ({ path }));

        // Case-study pages (code-backed collection in src/lib/projects.ts).
        const projectsRouteId = "/projects/$slug";
        if (isSitemapRouteIncluded(router.routesById[projectsRouteId])) {
          for (const project of projects) {
            const location = router.buildLocation({
              to: "/projects/$slug",
              params: { slug: project.slug },
              search: () => ({}),
              hash: "",
            });
            const path = sitemapPathForLocation(router, location, projectsRouteId);
            if (path) entries.push({ path });
          }
        }

        // Service detail pages (code-backed collection in src/components/services-offered.tsx).
        const servicesRouteId = "/services/$slug";
        if (isSitemapRouteIncluded(router.routesById[servicesRouteId])) {
          for (const group of serviceGroups) {
            const location = router.buildLocation({
              to: "/services/$slug",
              params: { slug: group.slug },
              search: () => ({}),
              hash: "",
            });
            const path = sitemapPathForLocation(router, location, servicesRouteId);
            if (path) entries.push({ path });
          }
        }

        if (entries.length === 0) {
          return new Response(
            'No pages are included in this sitemap. Check route decisions and ancestor exclusions. Setting "exclude-subtree" on the root excludes the entire site.',
            { status: 404, headers: { "Cache-Control": "no-store" } },
          );
        }
        return new Response(sitemapXML(BASE_URL, entries), {
          headers: { "Content-Type": "application/xml", "Cache-Control": "public, max-age=3600" },
        });
      },
    },
  },
});
