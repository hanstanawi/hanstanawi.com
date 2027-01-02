# Repository Guidelines

## Project Structure

- `src/app/` contains the Next.js App Router entry points, root layout, metadata routes, and global styles.
- `src/features/home/` contains the portfolio sections and their content. Update the adjacent `*.constant.ts` files when changing project listings, skills, or work history.
- `src/components/` holds shared UI, navigation, and layouts. Shared hooks, utilities, and types live in `src/hooks/`, `src/lib/`, and `src/types/`.
- `public/` serves static images, icons, SVG assets, and `resume.pdf`. Jest setup lives in `test/jest.setup.ts`, and component tests sit beside their source files.

## Development Commands

Use a Node.js release from the `engines.node` range and the pnpm version pinned in `package.json`.

- `pnpm install` installs dependencies and sets up Husky hooks.
- `pnpm dev` runs the local development server at `http://localhost:3000`.
- `pnpm build` creates the production build. Run `pnpm start` to preview it locally.
- `pnpm lint` checks ESLint rules. `pnpm lint:fix` applies available fixes, and `pnpm format` formats TypeScript files under `src/`.

## Coding Style and Naming

Use strict TypeScript and follow Prettier’s two-space indentation, single quotes, semicolons, and trailing commas. The Tailwind plugin sorts utility classes, and ESLint checks import and export ordering. Use PascalCase for component files such as `Navbar.tsx`, kebab-case for hook filenames such as `use-dark-mode.ts`, and existing suffixes such as `.constant.ts` and `.lib.ts`.

## Testing

Write component tests as adjacent `*.test.tsx` files using Jest, jsdom, and React Testing Library. Shared setup loads `jest-dom` matchers. Run `pnpm test` for the suite or `pnpm test:watch` while iterating. GitHub Actions runs `pnpm lint`, `pnpm build`, and `pnpm test:ci` for pull requests targeting `main`. Jest has no configured coverage threshold.

## Commits and Pull Requests

Use Conventional Commits, following examples such as `feat: update hero` and `fix: type mismatch`. Husky runs lint and staged-file checks, and Commitlint validates commit messages. In pull requests, summarize the change and how you verified it, link related issues when available, and include screenshots for visible changes.
