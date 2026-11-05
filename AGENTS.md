<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep portfolio project content in a shared browser-safe module and render detailed case studies at `/projects/$slug`, so listings and case-study pages stay consistent.
- Render case-study images through the shared screenshot gallery with bounded desktop and phone proportions and an accessible expanded view, so mixed captures never stretch the layout.
- Keep the homepage business-growth article in a dedicated browser-safe component rendered immediately after the hero, so editorial content stays separate from the portfolio layout.
- Keep the offered-services list in one browser-safe component that exports its group names (and a `useServiceGroupNames` hook for edited content), and let the inquiry form derive its service choices from that component, so the page and the form never drift apart; when merging groups, redirect retired slugs to the retained group and key its inquiry form by slug so the requested service stays current.
- Editable site content is stored as one JSON block per key in the site content table and read through `useContent(key, fallback)` / root-loader prefetch; every consumer keeps its built-in data as the fallback so the public site never breaks when a block is missing or the backend is down.
- The `/admin` editor renders a generic form from each block's JSON shape; icons stay in code and are matched by slug/name, so new content fields need no admin-form changes.
- Client perspectives and working terms use shared browser-safe defaults with separate CMS blocks; render unapproved quotes as explicitly labeled drafts so suggested wording cannot appear as verified social proof.
- Serve the brand mark and favicons from `public/` (same-origin files), not CDN asset pointers or an `onError` fallback: a server-rendered `<img>` fails before hydration attaches a handler, and Lovable's asset path isn't served on other hosts. Keep the full-fidelity mark for header/footer/phone icon and a stroke-thickened variant for the 16px tab icon, so the mark stays legible at tab size.
- GA4 lives in src/lib/analytics.ts: page views are sent manually on each route change with send_page_view off (no duplicates); link clicks are classified by one document listener; events must never carry names, emails, phones or message text.
- All outbound email goes through `sendEmail` in src/lib/email.ts, which posts to the Resend connector gateway; never call api.resend.com directly, so the linked connection stays the single source of credentials.

- Keep shop browsing in a browser-safe catalog using shared product helpers and accessible dialogs; extend legacy product fields in the shop editor without overwriting values, so optional details remain editable.
