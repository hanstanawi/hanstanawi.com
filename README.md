<div align="center">
  <img alt="Logo" src="public/icons/logo.png" width="100" />
</div>
<h1 align="center">
  hanstanawi.com
</h1>
<p align="center">
  The first iteration of <a href="https://www.hanstanawi.com" target="_blank">hanstanawi.com</a> built with <a href="https://www.nextjs.org/" target="_blank">Next.js</a>,  <a href="https://www.typescriptlang.org/" target="_blank">TypeScript</a>, <a href="https://www.tailwindcss.com" target="_blank">Tailwind CSS</a> and hosted on <a href="https://www.vercel.com" target="_blank">Vercel</a>
</p>
<br>

![demo](public/images/demo.png)

## 🛠 Installation and Set Up

Install Node.js 22.18.0 or later on the 22.x, 24.x, or 26.x release line. Use the pnpm version pinned in `package.json`.

1. Install dependencies

   ```sh
   pnpm install
   ```

   Learn more about installing [pnpm here](https://pnpm.io/installation)

2. Start the development server
   ```sh
   pnpm dev
   ```

## 🚀 Building and Running for Production

1. Generate a full static production build

   ```sh
   pnpm build
   ```

2. Preview the site

   ```sh
   pnpm start
   ```

## Dependency compatibility

Next.js remains on version 15 and Tailwind CSS on version 3 to preserve the site's existing browser support. Next.js 16 and Tailwind CSS 4 require newer browser versions.

ESLint stays on version 9 while the Next.js preset plugins do not support version 10. TypeScript remains on version 6.0 because the Next.js ESLint preset requires a version below 6.1. lint-staged stays on version 16 because version 17 requires Git 2.32 or newer.
