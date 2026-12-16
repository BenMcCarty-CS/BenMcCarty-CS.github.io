# benmccarty.tech

Personal portfolio site built with [Astro](https://astro.build): a blog, projects, my hardware setup, and an about page. Static output, no client-side framework; the only JavaScript shipped is the light/dark theme toggle.

## Quick start

Requires Node 22+ (see `.nvmrc`).

```sh
npm install
npm run dev        # http://localhost:4321
```

| Command                | What it does                                    |
| ---------------------- | ----------------------------------------------- |
| `npm run dev`          | Local dev server with hot reload (shows drafts) |
| `npm run build`        | Type-check (`astro check`) and build to `dist/` |
| `npm run preview`      | Serve the production build locally              |
| `npm run format`       | Format everything with Prettier                 |
| `npm run format:check` | Verify formatting (what CI runs)                |
| `npm run todo`         | List every remaining `TODO` placeholder         |

## Editor setup (Zed)

1. In Zed, open the Extensions panel (`ctrl-shift-x`) and install **Astro**. It adds syntax highlighting, autocomplete, and type errors for `.astro` files.
2. Run `npm install` once so Zed can find the project's Prettier and `prettier-plugin-astro`.

`.zed/settings.json` turns on format-on-save and makes `.astro` files format with the project's Prettier config, so what you save matches what CI checks. Indentation and line endings come from `.editorconfig`, which Zed reads automatically.

## Where things live

```
src/
├── site.config.ts          # Site title, tagline, nav tabs, social links, page intros
├── content.config.ts       # Schemas for blog / projects / setup (validated at build)
├── assets/
├── content/
│   ├── blog/               # One Markdown file and one jpg per post      → /blog/<file-name>/
│   ├── projects/           # One Markdown file and one jpg per project   → /projects/<file-name>/
│   └── setup/              # One Markdown file and one jpg per machine   → /setup/
├── data/about/
│   ├── bio.md              # About-page bio (Markdown)
│   └── index.ts            # Education, experience, skills (typed lists)
├── components/             # Header, footer, cards, theme toggle, …
├── layouts/                # BaseLayout (every page), ArticleLayout (posts/projects)
├── pages/                  # Routes
├── styles/global.css       # Design tokens (colors, fonts, spacing) + base styles
└── utils/content.ts        # Sorting / draft filtering for collections
public/                     # Copied as-is: CNAME, favicon, robots.txt, resume.pdf
```

## Editing content

- **New blog post:** add `src/content/blog/my-post.md` with `title`, `description`, `pubDate` (and optional `tags`, `updatedDate`, `draft: true`).
- **New project:** add `src/content/projects/my-project.md`. Set `featured: true` to show it on the home page and `order` to control sorting. `repo` / `demo` must be full URLs.
- **Setup machines:** edit `src/content/setup/laptop.md` and `desktop.md`. Each `specs` row is a `label` / `value` pair. To add a photo, put it next to the file and uncomment `image` / `imageAlt`.
- **Résumé link:** put your PDF at `public/resume.pdf` and set `RESUME.enabled = true` in `src/site.config.ts`.
- **Colors / fonts:** change the variables at the top of `src/styles/global.css`.

Frontmatter is validated against `src/content.config.ts`, so a typo or missing field fails the build with a clear error instead of shipping a broken page.

## Dependency notes

`package.json` has an `overrides` block that forces `css-what` ≥ 8.1.0 and `css-select` 7. They're pulled in by `svgo` (Astro's SVG optimizer), whose own pin still allows a `css-what` version with known advisories. Once a newer `svgo` or Astro ships with the patched version, delete the `overrides` block, run `npm install`, and check that `npm audit` is still clean.

Never run `npm audit fix --force` here: it "fixes" this by downgrading Astro by two major versions.

## Deploying to GitHub Pages with benmccarty.tech

0. (Recommended) Verify the domain on your GitHub account first — **Settings (your profile) → Pages → Add a domain** — which prevents domain-takeover attacks.
1. Push this folder to the `BenMcCarty-CS/benmccarty-cs.github.io` repo, default branch `main`. (Any repo name would work with a custom domain; this one also makes the site reachable at benmccarty-cs.github.io.)
2. In the repo: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Under **Settings → Pages → Custom domain**, enter `benmccarty.tech` and save. This repo setting is what sets the domain: GitHub ignores `public/CNAME` when deploying through Actions (the file is kept only as a fallback for branch-based deploys).
4. At your domain registrar, add DNS records for the apex domain:
    - `A` records for `@` → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
    - (optional) `AAAA` records for `@` → `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`
    - `CNAME` record for `www` → `benmccarty-cs.github.io`
5. Once DNS resolves, tick **Enforce HTTPS** in the Pages settings.

Every push to `main` then runs `.github/workflows/deploy.yml` (format check → type check → build → publish). Pull requests run the same checks via `ci.yml` without deploying.

### Other hosts

The output in `dist/` is plain static files, so Netlify, Cloudflare Pages, or Vercel work too: build command `npm run build`, output directory `dist`, Node 22. Delete `public/CNAME` and `.github/workflows/deploy.yml` if you switch.
