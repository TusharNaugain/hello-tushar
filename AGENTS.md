<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- Site sections live in src/components/home (homepage scenes) and src/components/site (shared: Nav, Footer, Doorway, Portal, ProductDemo, RoomExplorer, BetaForm); routes stay thin.
- Motion is CSS + small hooks in src/lib/motion.ts (no GSAP/Framer) to keep bundles light; every effect must be disabled under prefers-reduced-motion.
- Door clicks go through PortalProvider (src/components/site/Portal.tsx) for the clip-path "step through" transition; it skips straight to navigation for reduced motion.
- Brand colours are tokens in src/styles.css (mulberry, sage, linen, ink, dusty, butter, clay, forest); never hard-code hex in components.
- Forms: the House of Therapists join form writes to the shared Google Sheet "Auradeck Form Responses" (one tab per form name) through `src/lib/forms.ts` -> `src/routes/api.forms.ts` -> an Apps Script web app. The script address and secret are env vars (`FORMS_SCRIPT_URL`, `FORMS_SECRET`), never in the repo. To send a new form to the sheet, call `sendForm("<Tab name>", data)`; the tab and its headings are created automatically. BetaForm and the newsletter forms are still prototype placeholders (no backend); wire them only with approval.
- Pages carry noindex in __root while this is a private review prototype.
