import type { StoreConfig, ThemeMode } from '../types/store';

interface EditorialHeroProps {
  store: StoreConfig;
  themeMode: ThemeMode;
  onExplore: () => void;
}

export function EditorialHero({ store, themeMode, onExplore }: EditorialHeroProps) {
  const { hero } = store;
  const isDark = themeMode === 'nocturne';
  const hasNightPhoto = Boolean(hero.imageNight);

  return (
    <section className="theme-surface-transition border-b border-hairline bg-surface">
      <div className="mx-auto flex max-w-[1440px] flex-col lg:flex-row">
        {/* 60% Fotografía editorial a sangre */}
        <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-hairline bg-elevated lg:aspect-auto lg:min-h-[520px] lg:w-[60%] lg:border-b-0 lg:border-r">
          <img
            src={hero.imageDay}
            alt={hero.imageAlt}
            className={`photo-theme-transition h-full w-full object-cover ${
              isDark && !hasNightPhoto ? 'photo-warmth-dark' : ''
            }`}
          />
          {hero.imageNight && (
            <img
              src={hero.imageNight}
              alt={`${hero.imageAlt} — Modo oscuro`}
              aria-hidden={!isDark}
              className={`photo-theme-transition absolute inset-0 h-full w-full object-cover ${
                isDark ? 'opacity-100' : 'opacity-0'
              }`}
            />
          )}

          <div className="mono-meta absolute bottom-0 left-0 border-r border-t border-hairline bg-elevated px-3 py-1.5 text-[10px] text-muted">
            {isDark ? 'MODO OSCURO' : 'MODO CLARO'}
          </div>
        </div>

        {/* 40% Bloque derecho editorial */}
        <div className="flex w-full flex-col justify-between bg-surface lg:w-[40%]">
          <div className="flex flex-1 flex-col justify-between p-6 sm:p-10 lg:p-12">
            <div className="flex items-center justify-between border-b border-hairline pb-4">
              <span className="mono-meta text-[11px] text-muted">{hero.indexLabel}</span>
              <span className="mono-meta text-[11px] text-accent">
                1 USD = {store.exchangeRateArs} ARS
              </span>
            </div>

            <div className="my-10 lg:my-12">
              <h1 className="font-editorial text-[46px] leading-[1.03] tracking-[-0.02em] text-ink sm:text-[58px] xl:text-[66px]">
                {hero.title}
              </h1>
              <p className="mt-5 max-w-md text-[15px] font-normal leading-relaxed text-muted">
                {hero.subtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-6">
              <div className="flex flex-col gap-0.5">
                <span className="mono-meta text-[10px] text-muted">DESTACADA</span>
                <span className="mono-meta text-[12px] text-ink">{hero.featuredSku}</span>
              </div>

              <button
                type="button"
                onClick={onExplore}
                className="mono-meta border border-ink bg-surface px-4 py-2.5 text-[11px] text-ink transition-colors duration-150 hover:bg-ink hover:text-surface"
              >
                [ VER LÁMPARAS ]
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
