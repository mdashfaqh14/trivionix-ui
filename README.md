# Trivionix UI

Phase 0 provides the token atlas, registry helpers and preview test infrastructure. The component catalog starts empty.

## Cloud setup

Use Node.js 24 and pnpm 11 (tested with 11.25.0). The cloud image already provides both. Run these commands in the repository root.

```sh
pnpm install --frozen-lockfile
pnpm exec playwright install chromium
pnpm check
pnpm dev
```

Open `/tokens` on port 3000. Playwright starts its own Next.js server on port 3210. Stop the development server before running checks so the two processes do not contend for the Next.js development lock.

On a bare Linux host use `pnpm exec playwright install --with-deps chromium` to install OS libraries too. If the browser download is blocked and the managed browser is absent, Playwright automatically uses `/usr/bin/chromium` via `launchOptions.executablePath`. Set `CHROMIUM_PATH` to select another executable. The cloud image needs no global Corepack changes.

## Registry workflow

- Add each component under `registry/<category>/<slug>/` per AGENTS.md. Default-export a zero-argument React component from `demo.tsx`. Provide a standalone HTML document with its own scripts and styles.
- Run `pnpm build-registry-index` after adding or removing demos. It generates the static demo imports and shadcn registry. Set `REGISTRY_ORIGIN` to the public site origin before generating deployment files. The local default is `http://localhost:3000`.
- Visit `/preview/react/<slug>?theme=ocean&mode=dark&bg=mesh&texture=grain&count=2` or replace `react` with `html`.
- In `tests/components/<slug>.spec.ts`, call `runComponentSuite(slug, { interact, keyboard })`. Both callbacks receive an instance locator and the page. Assert the component's state changes within the supplied instance.
- `pnpm check` runs the quality gates, generates registry and search JSON, and merges Playwright results into metadata. The metadata step reads the last report and the reporter refreshes it after the current run. Review new visual baselines before committing.
