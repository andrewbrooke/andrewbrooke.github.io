# andrewbrooke.github.io

My portfolio: one page linking to my GitHub and my projects, built with [Astro](https://astro.build)
and served by GitHub Pages at https://andrewbrooke.github.io.

## Running it

Node 22.12 or newer.

```bash
npm ci
npm run dev            # http://127.0.0.1:4321
npm run build          # the static site, in dist/
npm run preview        # serve dist/
npm run format         # Prettier over the tree
npm run format:check   # what CI runs
```

The dev and preview servers listen on 127.0.0.1 only, and `--host` is refused. Astro sends anonymous
telemetry unless told not to: `npx astro telemetry disable`.

## Adding a project

Add an entry to `src/data/projects.ts`. `Art` is optional: a component that draws the card's cover,
like the two in `src/components/art/`. Without one, the card gets a plain gradient. The name,
role and intro at the top of the page are in `src/data/site.ts`.

## Deploying

`.github/workflows/deploy.yml` builds and deploys on every push to `master`. One-time setup:
Settings → Pages → Build and deployment → Source: **GitHub Actions**.

chordlight and GW2 Achievement Hunter are published from their own repos at `/chordlight/` and
`/gw2-achievement-hunter/` on the same origin, so no page here may use those paths, or the path of
any other project site.

## Dependencies

Three packages, pinned exactly: `astro`, `prettier` and `prettier-plugin-astro`. `.npmrc` turns
off install scripts for every npm command in this repo, and the workflow pins each action to a
commit. To add or upgrade a package, pick a version at least two weeks old, then:

```bash
npm install --package-lock-only --before=<date two weeks ago>   # resolve; installs nothing
npm audit                                                       # never `audit fix`
npm ci
npm audit signatures
```
