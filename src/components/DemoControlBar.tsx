export type AppView = 'client' | 'seller';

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
      <div className="mx-auto flex h-9 max-w-[1440px] items-center justify-between gap-x-6 px-4 sm:px-6 lg:px-8">
        <div className="mono-meta flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[11px]">
          <div className="flex items-center gap-1.5" role="group" aria-label="Selector de vista">
            <span className="text-muted">Vista demo:</span>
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
              {pendingOrdersCount > 0 && (
                <span className="ml-1.5 inline-flex h-4 min-w-4 items-center justify-center bg-accent px-1 text-[10px] leading-none text-surface">
                  {pendingOrdersCount}
                </span>
              )}
            </button>
          </div>
        </div>

        <span className="mono-meta hidden text-[10px] text-muted md:inline">
          LUMEN · DEMO
        </span>
      </div>
    </div>
  );
}
