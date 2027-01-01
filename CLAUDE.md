# Payload Lab

A small site for learning Next.js 16 with Payload 3. MongoDB Atlas. Use npm, not pnpm.

## How to work with me
- Reply in simple Malayalam. Keep code, file names and technical terms in English.
- I am learning. After each change, say which file changed and why, in a few lines.
- For a change that touches more than two files, show a short plan and wait for my OK.
- Do only what I asked. Suggest extra improvements; do not make them.
- If something is unclear, ask one question instead of guessing.

## Ask me first
- Deleting or overwriting database content
- Renaming or removing a collection, block or field (existing content can disappear from the site)
- Installing, removing or upgrading a package
- Committing, pushing or deploying

## Never
- Open, print or edit `.env`. If a variable is needed, tell me its name and I will add it.
- Put passwords, tokens or connection strings in code.
- Edit generated files by hand: `src/payload-types.ts`, `src/app/(payload)/`.
- Use email, calendar or drive connectors for this project.

## Where things are
- `src/collections/Pages.ts`: Pages collection and block schemas (see the file for the current list)
- `src/collections/Posts.ts`: blog posts
- `src/components/RenderBlocks.tsx`: how each block looks
- `src/app/(frontend)/`: site pages. `styles.css` holds all styling and colours.
- The page with slug `home` is shown at `/`.

## Adding a block
1. Add the schema in `Pages.ts` and put it in the `blocks` list.
2. Run `npm run generate:types`.
3. Add a `case` in `RenderBlocks.tsx`. It must match the block's `slug` exactly.
4. Style it in `styles.css` as a full-width `.band`.

## Payload rules
- Read content with the Local API (`getPayload`), not by fetching our own `/api`.
- The Local API skips access rules. When showing data for a logged-in user, pass `overrideAccess: false` and `user`.
- Keep `payload` and every `@payloadcms/*` package on the same version.

## Before saying it is done
Run `npm run generate:types` if the schema changed, then `npx tsc --noEmit`. Tell me the real result, including errors.

## Payload skill
This project uses the Payload CMS skill at `.claude/skills/payload/`.
Start with `SKILL.md` there, then see `reference/` for detailed docs.

## Tests
Do not run the e2e tests. They add and remove a user in the real database.
