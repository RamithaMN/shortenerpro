<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Agent instructions

These instructions apply to the entire repository. Read the relevant guide in [`docs/`](./docs/) before making changes; treat the repository and installed package documentation as the source of truth when details have changed.

## Required project guides

For detailed guidelines on specific topics, refer to the modular documentation in the [`docs/`](./docs/) directory. Always read the relevant guide before generating code:

- [Clerk authentication](./docs/clerk-authentication.md)
- [shadcn/ui components](./docs/shadcn-ui.md)

### MANDATORY: Read relevant individual guides before code

**It is critically important that you always read every relevant individual instruction file in [`docs/`](./docs/) before generating or changing any code, including edits, patches, generated files, scaffolding, tests, or configuration. Do not rely only on this summary or on a previous reading.**

- Before starting implementation, identify the relevant `/docs` files for the task and read them individually in full.
- If a task touches UI or components, read `docs/shadcn-ui.md`; if it touches authentication or current users, read `docs/clerk-authentication.md`.
- If applicable guides are added to or exist in `/docs` later, read them too. The repository may contain additional individual guides with topic-specific rules that override general guidance.
- When no single guide clearly applies, still inspect the individual files in `/docs` to determine relevance before writing code.
- Reading an unrelated file is not a substitute for reading the relevant one, and no code may be generated before the required relevant files have been read.

## Working rules

- Make the smallest complete change that fits the request. Preserve existing behavior and unrelated working-tree changes; do not overwrite or revert work you did not make.
- Follow established patterns in nearby code. Do not invent application features, APIs, schemas, or product behavior that are not requested or supported by the repository.
- Keep types strict; do not hide errors with `any`, unsafe casts, empty catches, or success-shaped fallback values.
- Never expose secrets, environment values, private database records, or authentication tokens to client code or logs.
- Update relevant documentation when behavior, architecture, setup, or conventions change.
- Run the narrowest applicable checks and state what was and was not verified.
- Do not add dependencies unless the requested implementation needs them; check existing packages and project conventions first.