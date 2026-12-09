# Architecture decisions

- Agent integrations use the generated `@lovable.dev/mcp-js` server with Lovable Cloud OAuth, so every tool call has a verified user identity and respects row-level access rules.
- Checkout uses a shared, versioned consent validator on the client and payment function and stores server-timestamped acceptance on Stripe sessions and subscriptions plus an admin-only `terms_acceptances` audit table, so purchases retain the terms version agreed to; bump the version whenever the terms change.- Internal payment alerts are sent only from the signature-verified `payments-webhook` (re-reading the session from Stripe, idempotent per session), never from a browser-callable function, so alerts can't be forged.
- Duplicate-host redirects to the canonical www domain live in an inline script at the top of `index.html` with an exact-match host allowlist and skip `/login` and `/.lovable/*`, so previews and the agent sign-in flow keep working on their own origin.
- `public/sitemap.xml` lists only indexable routes; `lastmod` comes from the last commit date of the page's own content files, never the build date.
- Use Libre Franklin for h1–h3 in `src/index.css` and keep Instrument Serif accents separate, so all main headings share the chosen typeface without changing accent styling.
