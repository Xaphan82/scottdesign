# Handoff kit: how to use it

This kit goes into a **new, empty React + TypeScript project**. Do these in order.

## 0. One-time tools (skip any you already have)

- Node.js LTS: https://nodejs.org (check with `node -v` in a terminal)
- Git: https://git-scm.com (check with `git --version`)
- VS Code, signed in to GitHub
- Claude Code: https://docs.claude.com/en/docs/claude-code (check with `claude --version`)

## 1. Create the repo on GitHub

On github.com → New repository. Name it (for example `scottdesign`), keep it Private or Public as you like,
and **don't** add a README, .gitignore or license (the project makes its own). Create it and copy its URL.

## 2. Create the project and push it

In a terminal, in the folder where you keep projects:

```
npm create vite@latest scottdesign -- --template react-ts
cd scottdesign
npm install
npm run build
git init
git add .
git commit -m "Vite React TypeScript starter"
git branch -M main
git remote add origin <your repo URL>
git push -u origin main
```

`npm run build` should finish without errors and create a `dist` folder; that's what Cloudflare builds too.

## 3. Connect Cloudflare (proves deploys work before any real code)

Cloudflare account → Workers & Pages → Create application → **Import a repository** → this repo.
Build command `npm run build`, deploy command `npx wrangler deploy`. Then open the Worker → Settings →
Domains & Routes and enable the **workers.dev** route. The kit's `wrangler.jsonc` must be in the repo root, and its
`name` must match the Worker's name. You'll get a `*.workers.dev` address; every push to `main` updates it.

## 4. Add the kit and push

Unzip this kit into the project root (next to `package.json`). Merge into the existing `public/` folder.

```
git add .
git commit -m "Add design handoff kit"
git push
```

## 5. Start Claude Code

Open the project folder in VS Code, open the terminal and run `claude`. Paste:

> Read CLAUDE.md and open the designs in design-handoff/designs. Then build phase 1 only:
> remove the Vite starter demo, install react-router-dom and the two @fontsource packages, set up the design
> tokens and fonts in src/index.css, the routes, and the SiteHeader and SiteFooter (desktop and mobile).
> Explain what you built and why, run the build and lint, commit, push, and stop so I can review.

Review on the `*.workers.dev` address (and `npm run dev` locally), then ask for the next phase. CLAUDE.md lists all six.

Note: opened straight in a browser, the design files show every state at once (Quick look panels and
the mobile menu appear open, and the copy button shows both icons). The screenshots show the default state.

## Review tips

- Compare with the screenshots side by side, at full width and at 390px (browser dev tools, device toolbar).
- Ask Claude Code to explain any file you want to understand. Ask for small changes in plain words.

## Going live

Dec 14–15: follow steps 4–6 of the "Moving scottdesign.info off Wix" guide (DNS, nameservers, custom domains).
