import { Fragment, useState } from 'react';
import type { Product, SyncLog } from '../types/store';
import { computePriceDeltaPercent, formatMoney, padTwoDigits } from '../utils/format';

interface SellerCatalogTabProps {
  products: Product[];
  exchangeRateArs: number;
  lastSync: SyncLog | null;
  isSyncing: boolean;
  onSimulateSync: () => void;
}

export function SellerCatalogTab({
  products,
  exchangeRateArs,
  lastSync,
  isSyncing,
  onSimulateSync,
}: SellerCatalogTabProps) {
  const [expandedSkus, setExpandedSkus] = useState<Record<string, boolean>>(() => {
    const first = products[0];
    return first ? { [first.sku]: true } : {};
  });

  const toggleSku = (sku: string) => {
    setExpandedSkus((prev) => ({
      ...prev,
      [sku]: !prev[sku],
    }));
  };

  return (
    <div>
      {/* Barra de actualización inline */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-hairline bg-elevated px-4 py-4 sm:px-6 lg:px-8">
        <div className="space-y-1">
          <p className="mono-meta text-[11px] text-ink">
            {padTwoDigits(products.length)} LÁMPARAS · 1 USD = {exchangeRateArs} ARS
          </p>
          {lastSync ? (
            <p className="mono-meta text-[10px] text-accent" role="status" aria-live="polite">
              ✓ LISTA ACTUALIZADA ({lastSync.timestamp}) — {lastSync.updatedSkus} PRECIOS (+
              {lastSync.deltaPercent}%)
            </p>
          ) : (
            <p className="mono-meta text-[10px] text-muted">
              TOCÁ EL BOTÓN PARA SIMULAR UNA ACTUALIZACIÓN DE PRECIOS
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={onSimulateSync}
          disabled={isSyncing}
          className="mono-meta border border-ink bg-surface px-4 py-2.5 text-[11px] text-ink transition-colors duration-150 hover:bg-ink hover:text-surface disabled:opacity-50"
        >
          {isSyncing ? '[ ACTUALIZANDO... ]' : '[ ACTUALIZAR LISTA ]'}
        </button>
      </div>

      {/* Tabla expandible por producto */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[780px] border-collapse text-left">
          <thead>
            <tr className="mono-meta border-b border-hairline bg-elevated text-[10px] text-muted">
              <th className="border-r border-hairline px-4 py-3 font-normal sm:px-6">CÓDIGO</th>
              <th className="border-r border-hairline px-4 py-3 font-normal">LÁMPARA</th>
              <th className="border-r border-hairline px-4 py-3 text-right font-normal">
                PRECIO USD
              </th>
              <th className="border-r border-hairline px-4 py-3 text-right font-normal">
                PRECIO ARS
              </th>
              <th className="border-r border-hairline px-4 py-3 text-right font-normal">CAMBIO</th>
              <th className="px-4 py-3 text-right font-normal sm:px-6">HISTORIAL</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-hairline">
            {products.map((product) => {
              const isExpanded = Boolean(expandedSkus[product.sku]);
              const historyCount = product.priceHistory.length;
              const previousEntry =
                historyCount >= 2 ? product.priceHistory[historyCount - 2] : undefined;
              const latestDelta = computePriceDeltaPercent(
                product.priceUsd,
                previousEntry?.priceUsd,
              );

              return (
                <Fragment key={product.sku}>
                  <tr className="bg-surface transition-colors duration-150 hover:bg-elevated">
                    <td className="mono-meta border-r border-hairline px-4 py-4 text-xs text-accent sm:px-6">
                      {product.sku}
                    </td>

                    <td className="border-r border-hairline px-4 py-4">
                      <p className="text-sm font-medium text-ink">{product.name}</p>
                      <p className="mt-0.5 text-xs text-muted">
                        {product.lightingType} · {product.specs[0]}
                      </p>
                    </td>

                    <td className="mono-num border-r border-hairline px-4 py-4 text-right text-xs font-medium text-ink">
                      {formatMoney(product.priceUsd, 'USD', exchangeRateArs)}
                    </td>

                    <td className="mono-num border-r border-hairline px-4 py-4 text-right text-xs text-muted">
                      {formatMoney(product.priceUsd, 'ARS', exchangeRateArs)}
                    </td>

                    <td className="mono-num border-r border-hairline px-4 py-4 text-right text-xs">
                      {latestDelta === null ? (
                        <span className="text-muted">—</span>
                      ) : (
                        <span className={latestDelta >= 0 ? 'text-accent' : 'text-ink'}>
                          {latestDelta >= 0 ? `+${latestDelta}%` : `${latestDelta}%`}
                        </span>
                      )}
                    </td>

                    <td className="px-4 py-4 text-right sm:px-6">
                      <button
                        type="button"
                        onClick={() => toggleSku(product.sku)}
                        aria-expanded={isExpanded}
                        className="mono-meta border border-hairline bg-surface px-2.5 py-1.5 text-[10px] text-ink transition-colors duration-150 hover:border-ink"
                      >
                        {isExpanded
                          ? `[ − OCULTAR (${padTwoDigits(historyCount)}) ]`
                          : `[ + VER (${padTwoDigits(historyCount)}) ]`}
                      </button>
                    </td>
                  </tr>

                  {isExpanded && (
                    <tr className="bg-elevated">
                      <td colSpan={6} className="p-0">
                        <div className="border-t border-hairline px-4 py-4 sm:px-8">
                          <div className="mb-2.5 flex items-center justify-between">
                            <span className="mono-meta text-[10px] text-muted">
                              HISTORIAL DE PRECIOS · {product.sku}
                            </span>
                            <span className="mono-meta text-[10px] text-muted">
                              {padTwoDigits(historyCount)} CAMBIOS
                            </span>
                          </div>

                          <table className="w-full border border-hairline bg-surface text-left">
                            <thead>
                              <tr className="mono-meta border-b border-hairline bg-elevated text-[10px] text-muted">
                                <th className="border-r border-hairline px-3 py-2 font-normal">
                                  FECHA
                                </th>
                                <th className="border-r border-hairline px-3 py-2 text-right font-normal">
                                  USD
                                </th>
                                <th className="border-r border-hairline px-3 py-2 text-right font-normal">
                                  ARS
                                </th>
                                <th className="px-3 py-2 text-right font-normal">CAMBIO</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-hairline">
                              {[...product.priceHistory]
                                .map((entry, idx) => {
                                  const prev = idx > 0 ? product.priceHistory[idx - 1] : undefined;
                                  return {
                                    entry,
                                    delta: computePriceDeltaPercent(entry.priceUsd, prev?.priceUsd),
                                    isCurrent: idx === product.priceHistory.length - 1,
                                  };
                                })
                                .reverse()
                                .map(({ entry, delta, isCurrent }, reverseIdx) => (
                                  <tr key={`${product.sku}-${entry.date}-${reverseIdx}`}>
                                    <td className="mono-num border-r border-hairline px-3 py-2 text-xs text-ink">
                                      {entry.date}
                                      {isCurrent && (
                                        <span className="mono-meta ml-2 text-[10px] text-accent">
                                          [ ACTUAL ]
                                        </span>
                                      )}
                                    </td>
                                    <td className="mono-num border-r border-hairline px-3 py-2 text-right text-xs text-ink">
                                      {formatMoney(entry.priceUsd, 'USD', exchangeRateArs)}
                                    </td>
                                    <td className="mono-num border-r border-hairline px-3 py-2 text-right text-xs text-muted">
                                      {formatMoney(entry.priceUsd, 'ARS', exchangeRateArs)}
                                    </td>
                                    <td className="mono-num px-3 py-2 text-right text-xs">
                                      {delta === null ? (
                                        <span className="text-muted">INICIAL</span>
                                      ) : (
                                        <span className="text-accent">
                                          {delta >= 0 ? `+${delta}%` : `${delta}%`}
                                        </span>
                                      )}
                                    </td>
                                  </tr>
                                ))}
                            </tbody>
                          </table>
                        </div>
                      </td>
                    </tr>
                  )}
                </Fragment>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
