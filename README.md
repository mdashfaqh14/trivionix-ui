# Trivionix UI

The registry includes 12 components in React and standalone HTML. Open `/preview/react/animated-tabs` or `/preview/html/animated-tabs` to try one.

## Cloud setup

Use Node.js 24 and pnpm 11 (tested with 11.25.0). The cloud image already provides both. Run these commands in the repository root.

```sh
pnpm install --frozen-lockfile
pnpm exec playwright install chromium
pnpm check
pnpm dev
```

Open `/tokens` on port 3000. Playwright builds the production app and starts it on port 3210.

On a bare Linux host use `pnpm exec playwright install --with-deps chromium` to install OS libraries too. If the browser download is blocked and the managed browser is absent, Playwright automatically uses `/usr/bin/chromium` via `launchOptions.executablePath`. Set `CHROMIUM_PATH` to select another executable. The cloud image needs no global Corepack changes.

## Registry workflow

- Dev, build and check run `pnpm generate` before using the site. It creates the ignored registry, static demos, search data, docs, theme fragments and downloads. Copy HTML includes both modes of the chosen preset, the selected decorations and system font fallbacks. The full theme system download includes all presets and embedded fonts.
- Add each component under `registry/<category>/<slug>/` per AGENTS.md. Default-export a zero-argument React component from `demo.tsx`. Place `<!-- tx:tokens -->` in the HTML head. Keep token definitions out of the source. Run `pnpm build-html` to inline them into `public/html/<slug>.html`.
- Run `pnpm build-registry-index` after adding or removing demos. It generates the static demo imports and shadcn registry. Set `REGISTRY_ORIGIN` to the public site origin before generating deployment files. The local default is `http://localhost:3000`.
- Visit `/preview/react/<slug>?theme=ocean&mode=dark&bg=mesh&texture=grain&count=2` or replace `react` with `html`.
- In `tests/components/<slug>.spec.ts`, call `runComponentSuite(slug, { interact, keyboard })`. Both callbacks receive an instance locator and the page. Assert the component's state changes within the supplied instance.
- `pnpm check` runs the full matrix for components changed against `origin/main` and one React smoke case for each remaining component. Shared library, harness or motion changes run both React and HTML at 1440 pixels in light Trivionix for the remaining components. Five of those components rotate into the full matrix each UTC day. The runner prints the sample. Use `pnpm check:full` for the complete matrix.
- Both commands run the quality gates, generate registry and search JSON, and merge Playwright results into metadata. The metadata step reads the last report and the reporter refreshes it after the current run. Review new visual baselines before committing.
