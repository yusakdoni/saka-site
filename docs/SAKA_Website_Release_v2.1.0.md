# SAKA v2.1.0 - SEO & conversion operations
Recovery: production v2.0.0 commit 44a59be4c100642f43236fef9ee0cf8ffbcf40ad; Vercel deployment dpl_2yPSdyAnrp382PqiuQKgso1CWrEX.
## Release scope
- PostCSS 8.5.23 direct and transitive override, keeping Next.js 15.5.29. Production dependency audit returned zero findings.
- Commercial FAQs, cross-links from insights to validated service landing pages, facilities inquiry-only page and sitemap, skip-link, form feedback accessibility.
- GA4 optional, enabled with NEXT_PUBLIC_GA_MEASUREMENT_ID when a verified SAKA web stream exists. No analytics traffic before explicit consent; reject keeps form working. No form payload in custom analytics events.
- Configure GA4 stream enhanced measurement to exclude automatic outbound link clicks/form interactions/URL query parameters; verify DebugView with a synthetic browsing session and inspect events before marking tracking operational. Mark generate_lead as key event; request_quotation is intent, not a submitted inquiry. Use a new deployment after configuring the public environment variable.
## Commercial intent
- Corporate website: company profile website, website B2B, requirements and handover. Competitor observations: tangerangwebsite.id and ngebuatin.web.id emphasize consultation and website use cases.
- Reporting: dashboard KPI dari Excel/Google Sheets, laporan bisnis, data validation. Marketplace services illustrate narrow deliverables, not a comparable price benchmark.
- Procurement: RFQ laptop, printer dan perangkat IT kantor, specifications, quantity, warranty and lead-time. kla.co.id/business.html and bursamultimediagroup.co.id/penawaran demonstrate RFQ paths; no price, stock or SLA claims copied.
- Facility: inquiry only, no claim of construction availability or guaranteed scope; no geographic storefront claim.
- Google Search Console: verify correct web property, submit /sitemap.xml, inspect priority commercial URLs and crawl reports. Google Business Profile requires actual eligibility; registered virtual office is not a walk-in storefront. Do not claim verified or indexed status absent evidence.
## Weekly measurement
Use SEO_Weekly_Monitoring_v2.1.0.csv, one row per week. GSC impressions/clicks/CTR/average position; GA4 sessions and organic sessions (consented population only); CRM qualified leads, quotations and actual orders. Record missing data as blank, never zero unless observed. CTR = clicks/impressions; conversion rate = successful inquiries/sessions (same measurement scope); lead qualification separate from raw inquiries. Filter QA test messages out of CRM metrics. No revenue claimed until actual orders.
