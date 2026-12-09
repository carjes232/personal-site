# Daniel Cardenas — professional portfolio

A personal portfolio focused on deploying AI with operations teams, from workflow discovery to production rollout and iteration. Quiver leads the case studies, with production voice agents, backend systems, and edge ML as supporting work. Company source material and private operational records stay outside this repository.

## Stack and development

Next.js App Router, React, TypeScript, Tailwind CSS and Contentlayer 2.

    npm ci
    npm run dev

Validation:

    npm run lint
    npm run build

On a shared host, bound build workers and use the existing capacity/admission procedure rather than unrestricted parallel builds.

## Content and profile

- Public case studies: src/content/projects/*.mdx.
- Notes: src/content/notes/*.mdx.
- Schema: contentlayer.config.ts.
- Public profile facts: src/lib/profile.ts.
- English CV source: resume/resume_daniel_cardenas.md.
- LATAM English and Spanish CV sources: resume/resume_applied_ai_remote_latam.md and resume/resume_daniel_cardenas_es.md.
- Rebuild the public résumé PDFs with: bash resume/build-public.sh (requires pandoc and xelatex).

Keep experience, attribution and languages aligned across these surfaces. Portuguese is A2–B1, self-assessed. For Quiver, QA leadership's four-month capacity estimate and the scoped Teams delivery counts have different sources. Preserve the attribution, cohort, and window when using either figure.

## Readable formats and discovery

- /profile: server-rendered professional summary.
- /profile.json: versioned JSON profile and project index.
- /llms.txt: plain-text project discovery index.
- /projects/{slug}/source: text generated from the same public MDX body as each case study.
- /robots.txt and /sitemap.xml: public crawl discovery.
- /og/{slug}: project social previews.

The text index is a convenience convention, not a search-ranking or model-ingestion guarantee. These routes contain only public profile and case-study content. Do not add private evidence paths, client data, credentials or internal records to public assets or metadata.

Existing project URLs remain stable. UI changes should preserve server-rendered content, keyboard access and reduced-motion preferences.
