# Brand favicon for the site

## What you will see

The browser tab, bookmark list and phone home screen stop showing the generic
Lovable icon and start showing your own mark: an ascending stepped stroke that
reads as an "N", drawn in a lime-to-cyan gradient on a dark slate tile — the
same colours the site already uses.

The mark works at 16px in a crowded tab bar and at 180px as a phone icon.

## The mark

```text
        ●          <- node: a handoff point (automation, growth reached)
       /
      /   ▗
     /   ▗     <- three rising steps = an "N", a growth curve,
    ▗   ▗         and a pipeline handoff
   ▗___▗
```

One shape, three readings: your initial, a growth line going up, and a flow of
steps handed from one to the next. That keeps it personal without being a plain
"NK" monogram, and it stays legible when shrunken to a tab.

- Gradient: site lime into the cyan used elsewhere in the theme
- Tile: dark slate, softly rounded corners, so the icon holds its shape on both
  light and dark browser bars
- No words, no tagline — a wordmark disappears at 16px

## Steps

1. **Draw the mark.** Generate two candidates as isolated marks on a clean
   background, pick the stronger one, then tighten it (stroke weight, node
   placement) until it reads at tab size.
2. **Cut the icon files.** Fill the tile with the site's dark slate, then save
   three sizes from the same artwork: a 64px tab icon, a 180px phone icon, and
   the full-size source kept in the project for reuse (invoice headers, business
   card, social preview later).
3. **Point the site at it.** Update the icon reference in the root route so the
   tab reads the new file, and add the phone-icon reference.
4. **Update the default in the editor.** The admin "Site settings" block carries
   a favicon field; its built-in default currently points at the old file, so it
   will be pointed at the new one. Your existing upload-from-admin override keeps
   working — anything you upload there still wins.
5. **Remove the old icon** so nothing stale is served.
6. **Check it.** Confirm the file is served, the page asks for it, and the icon
   is still recognisable when rendered at 16px and 32px.

## Technical details

- New files: `public/favicon.png` (64x64, opaque dark-slate tile),
  `public/apple-touch-icon.png` (180x180), and the full-size source kept under
  `src/assets/` for later reuse.
- `src/routes/__root.tsx` — the `rel: "icon"` link currently falls back to
  `/favicon.ico`; it becomes `/favicon.png` with a PNG type, plus a
  `rel: "apple-touch-icon"` link. The `site_settings.faviconUrl` override stays
  in front, so an admin-uploaded icon still takes priority.
- `src/lib/homepage-content.ts` — `defaultSiteSettings.faviconUrl` changes from
  `/favicon.ico` to `/favicon.png`. No saved "site settings" row exists in the
  database, so this default is what the live site actually reads.
- Delete `public/favicon.ico` once the new reference is in place.
- The gradient and slate are taken from the existing theme tokens
  (`--primary` lime, the cyan chart colour, `--background` slate) rather than new
  hex values, so the icon cannot drift from the site.
