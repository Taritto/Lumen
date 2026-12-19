import type { AppView } from '../types/store';

interface DemoControlBarProps {
  activeView: AppView;
  pendingOrdersCount: number;
  onSelectView: (view: AppView) => void;
}

export function DemoControlBar({
  activeView,
  pendingOrdersCount,
  onSelectView,
}: DemoControlBarProps) {
  return (
    <div className="theme-surface-transition border-b border-hairline bg-elevated text-ink">
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-2 sm:px-6 lg:px-8">
        <div className="mono-meta flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[11px]">
          <div className="flex items-center gap-1.5" role="group" aria-label="Selector de vista">
            <span className="text-muted">[ VISTA:</span>
            <button
              type="button"
              onClick={() => onSelectView('client')}
              aria-pressed={activeView === 'client'}
              className={`px-1 py-0.5 transition-colors duration-150 ${
                activeView === 'client'
                  ? 'text-accent underline decoration-1 underline-offset-4'
                  : 'text-muted hover:text-ink'
              }`}
            >
              CLIENTE
            </button>
            <span className="text-muted">|</span>
            <button
              type="button"
              onClick={() => onSelectView('seller')}
              aria-pressed={activeView === 'seller'}
              className={`px-1 py-0.5 transition-colors duration-150 ${
                activeView === 'seller'
                  ? 'text-accent underline decoration-1 underline-offset-4'
                  : 'text-muted hover:text-ink'
              }`}
            >
              VENDEDOR
              {pendingOrdersCount > 0 ? ` (${pendingOrdersCount})` : ''}
            </button>
            <span className="text-muted">]</span>
          </div>
        </div>

        <span className="mono-meta hidden text-[10px] text-muted md:inline">
          LUMEN · DEMO
        </span>
      </div>
    </div>
  );
}
