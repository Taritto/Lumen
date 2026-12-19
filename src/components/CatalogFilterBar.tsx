import type { LightingType } from '../types/store';
import { padTwoDigits } from '../utils/format';

interface CatalogFilterBarProps {
  lightingTypes: readonly LightingType[];
  activeType: LightingType | null;
  resultCount: number;
  onSelectType: (type: LightingType | null) => void;
}

export function CatalogFilterBar({
  lightingTypes,
  activeType,
  resultCount,
  onSelectType,
}: CatalogFilterBarProps) {
  return (
    <section
      aria-label="Filtros por categoría"
      className="theme-surface-transition bg-elevated"
    >
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-2">
          <span className="mono-meta mr-1 text-[10px] text-muted">FILTRAR:</span>
          <button
            type="button"
            onClick={() => onSelectType(null)}
            aria-pressed={activeType === null}
            className={`mono-meta px-1 py-0.5 text-[11px] transition-colors duration-150 ${
              activeType === null
                ? 'text-accent underline decoration-1 underline-offset-4'
                : 'text-muted hover:text-ink'
            }`}
          >
            [ TODOS ]
          </button>

          {lightingTypes.map((type) => {
            const isActive = activeType === type;
            return (
              <button
                key={type}
                type="button"
                onClick={() => onSelectType(isActive ? null : type)}
                aria-pressed={isActive}
                className={`mono-meta px-1 py-0.5 text-[11px] transition-colors duration-150 ${
                  isActive
                    ? 'text-accent underline decoration-1 underline-offset-4'
                    : 'text-muted hover:text-ink'
                }`}
              >
                [ {type} ]
              </button>
            );
          })}
        </div>

        <span className="mono-meta shrink-0 text-[11px] text-muted">
          {padTwoDigits(resultCount)} {resultCount === 1 ? 'LÁMPARA' : 'LÁMPARAS'}
        </span>
      </div>
    </section>
  );
}
