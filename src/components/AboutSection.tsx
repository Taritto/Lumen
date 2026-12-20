import type { StoreConfig } from '../types/store';

interface AboutSectionProps {
  store: StoreConfig;
}

export function AboutSection({ store }: AboutSectionProps) {
  const { about } = store;

  return (
    <section
      id="quienes-somos"
      aria-labelledby="quienes-somos-title"
      className="theme-surface-transition scroll-mt-16 border-b border-hairline bg-surface"
    >
      {/* Alto mínimo: pantalla completa debajo del header fijo (64px) */}
      <div className="mx-auto grid min-h-[calc(100svh-64px)] max-w-[1440px] grid-cols-1 lg:grid-cols-12">
        {/* Texto */}
        <div className="flex flex-col justify-between gap-12 px-4 py-14 sm:px-6 lg:col-span-7 lg:border-r lg:border-hairline lg:px-8 lg:py-20">
          <div>
            <p className="mono-meta text-[11px] text-muted">Quiénes somos</p>
            <h2
              id="quienes-somos-title"
              className="mt-6 max-w-xl text-[40px] text-ink sm:text-[52px]"
            >
              {about.title}
            </h2>
            <div className="mt-8 max-w-xl space-y-4 text-[15px] leading-relaxed text-muted">
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* Datos clave en grilla de líneas finas */}
          <dl className="grid grid-cols-1 border-l border-t border-hairline sm:grid-cols-3">
            {about.facts.map((fact) => (
              <div key={fact.label} className="border-b border-r border-hairline px-5 py-5">
                <dt className="mono-meta text-[10px] text-muted">{fact.label}</dt>
                <dd className="mt-2 text-[15px] text-ink">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Imagen */}
        <div className="relative aspect-[4/5] overflow-hidden border-t border-hairline bg-elevated lg:col-span-5 lg:aspect-auto lg:border-t-0">
          <img
            src={about.image}
            alt={about.imageAlt}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
