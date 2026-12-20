# AI development guidelines

- Inspect the latest repository state before making changes.
- Read existing documentation and VitePress configuration before editing.
- Use official NestJS documentation as the primary source; verify version-sensitive claims.
- Keep explanations concise and include practical TypeScript examples when useful.
- Follow existing content structure and language; ask the owner when unclear.
- Make only changes explicitly requested by the owner. Do not modify unrelated files.
- Check affected links and navigation, and run the configured build when possible. Report unverified checks and blockers.
- Keep conversational replies short and direct.

## Documentation language and style

- Write explanations in clear, concise Persian.
- Write headings, navigation labels, sidebar labels, and user-facing interface text in Persian, aligned with the official NestJS documentation. Preserve English technical terms where useful.
- Preserve technical terms in English.
- Write all programming examples exclusively in TypeScript using ESM (ECMAScript Modules), not CommonJS. Use ESM-compatible project setup and imports. Write code and code comments in English.
- Use Fastify as the HTTP adapter in all project setup and platform-specific examples. Do not use Express in examples.
- Use English file and directory names.
- Render Persian prose and headings right-to-left (RTL) and code left-to-right (LTR).
- Include direct links to the relevant official NestJS documentation pages.

## Content organization

- Group closely related topics within a single page using the reusable `DocTabs` component instead of adding unnecessary sidebar entries.
- Keep independent topics on separate pages when appropriate.
- Disable the page outline when tab-specific headings would otherwise appear together in the outline.
