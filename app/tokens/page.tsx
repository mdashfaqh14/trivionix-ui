import {
  themes,
  backgrounds,
  textures,
  TxTheme,
} from "@/registry/lib/tx-theme-provider";
export default function Tokens() {
  return (
    <main className="mx-auto max-w-screen-2xl p-5 md:p-10">
      <h1 className="text-4xl font-semibold tracking-tight">Token atlas</h1>
      <p className="mt-3 text-muted">
        10 presets · 2 modes · 8 backgrounds · 11 textures
      </p>
      {themes.map((theme) => (
        <section key={theme} className="mt-12">
          <h2 className="text-2xl font-semibold">{theme}</h2>
          <div className="mt-4 grid gap-4 xl:grid-cols-2">
            {(["light", "dark"] as const).map((mode) => (
              <TxTheme
                key={mode}
                theme={theme}
                mode={mode}
                className="min-w-0 rounded-tx border border-line p-4"
              >
                <h3 className="text-lg font-medium">{mode}</h3>
                {backgrounds.map((background) => (
                  <div key={background} className="mt-4">
                    <h4 className="mb-1 text-sm text-muted">{background}</h4>
                    <div className="grid grid-cols-3 gap-1 sm:grid-cols-6">
                      {textures.map((texture) => (
                        <TxTheme
                          key={texture}
                          theme={theme}
                          mode={mode}
                          background={background}
                          texture={texture}
                          className="swatch flex h-20 items-end justify-center rounded-tx border border-line pb-1"
                        >
                          <span className="rounded-tx bg-surface px-1 font-mono text-xs">
                            {texture}
                          </span>
                        </TxTheme>
                      ))}
                    </div>
                  </div>
                ))}
              </TxTheme>
            ))}
          </div>
        </section>
      ))}
    </main>
  );
}
