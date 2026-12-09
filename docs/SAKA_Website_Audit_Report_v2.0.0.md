# SAKA website audit v2.0.0
Date: 9 December 2026
Baseline: production commit 927e4c0de2c61ae83c604875a1eb7c7936b06904, release/link-in-bio. Main was 3e16b65; production includes additional links and updated WhatsApp. Preserve original logos and existing architecture.
## Findings and remediation
- Next.js App Router 15.5.24, React 19, TypeScript, Tailwind CSS, Resend; no lockfile in baseline. Add lockfile.
- Old website focused on ERP and AI, lacked three-line navigation; use scope-controlled IT and order-based procurement, and facilities development status.
- Registered office corrected from Tangerang to Jakarta Selatan, explicitly virtual office. No location pin or LocalBusiness claim.
- Instagram and contact links consolidated; official customer-facing WhatsApp retained from production. Reconciliation of older registration contact details remains pending.
- Canonical previously inherited home URL by static pages; set individual canonicals; update sitemap, Organization schema, and preserve redirects for withdrawn offerings.
- Contact endpoint used environment names different from configured deployment names; support both. Keep secrets server-side.
- External client examples lack sufficient publishing evidence for this release; retain internally as draft; internal SAKA website is demonstrable.
- Construction readiness and specialist scopes remain unverified; do not market as ready-to-deliver. Product sourcing remains conditional on confirmed specification, supplier, stock, and warranty.
- Existing HTTP security headers preserved; no tracked secret file observed (example only).
- Google Business Profile verification and Search Console access not established; do not claim verification or indexing.
