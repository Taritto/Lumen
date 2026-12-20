import { useState } from 'react';
import type { Order, OrderStatus } from '../types/store';
import { formatMoney } from '../utils/format';

interface SellerOrdersTabProps {
  orders: Order[];
  onChangeOrderStatus: (orderId: string, status: OrderStatus) => void;
}

const ORDER_STATUSES: OrderStatus[] = ['NUEVO', 'COORDINANDO', 'CERRADO'];

export function SellerOrdersTab({ orders, onChangeOrderStatus }: SellerOrdersTabProps) {
  const [statusFilter, setStatusFilter] = useState<OrderStatus | 'TODOS'>('TODOS');

  const visibleOrders =
    statusFilter === 'TODOS'
      ? orders
      : orders.filter((order) => order.status === statusFilter);

  return (
    <div>
      {/* Sub-barra de estado */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline bg-elevated px-4 py-3 sm:px-6 lg:px-8">
        <div className="mono-meta flex flex-wrap items-center gap-3 text-[11px]">
          <span className="text-muted">ESTADO:</span>
          {(['TODOS', ...ORDER_STATUSES] as const).map((status) => {
            const count =
              status === 'TODOS'
                ? orders.length
                : orders.filter((order) => order.status === status).length;
            const isActive = statusFilter === status;
            return (
              <button
                key={status}
                type="button"
                onClick={() => setStatusFilter(status)}
                aria-pressed={isActive}
                className={`px-1 py-0.5 transition-colors duration-150 ${
                  isActive
                    ? 'text-accent underline decoration-1 underline-offset-4'
                    : 'text-muted hover:text-ink'
                }`}
              >
                {status} · {count}
              </button>
            );
          })}
        </div>
        <span className="mono-meta text-[10px] text-muted">PEDIDOS POR WHATSAPP</span>
      </div>

      {visibleOrders.length === 0 ? (
        <div className="px-6 py-14 lg:px-8">
          <p className="font-editorial text-3xl text-ink">Sin pedidos en este estado</p>
          <p className="mt-1 text-sm text-muted">
            Los pedidos que lleguen desde el carrito van a aparecer acá.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[820px] border-collapse text-left">
            <thead>
              <tr className="mono-meta border-b border-hairline bg-elevated text-[10px] text-muted">
                <th className="border-r border-hairline px-4 py-3 font-normal sm:px-6">
                  PEDIDO / FECHA
                </th>
                <th className="border-r border-hairline px-4 py-3 font-normal">CLIENTE</th>
                <th className="border-r border-hairline px-4 py-3 font-normal">PRODUCTOS</th>
                <th className="border-r border-hairline px-4 py-3 text-right font-normal">
                  TOTAL
                </th>
                <th className="px-4 py-3 font-normal sm:px-6">ESTADO</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline">
              {visibleOrders.map((order) => (
                <tr
                  key={order.id}
                  className="bg-surface align-top transition-colors duration-150 hover:bg-elevated"
                >
                  <td className="border-r border-hairline px-4 py-4 sm:px-6">
                    <p className="mono-meta text-xs font-medium text-ink">{order.id}</p>
                    <p className="mono-num mt-1 text-[11px] text-muted">{order.createdAt}</p>
                  </td>

                  <td className="border-r border-hairline px-4 py-4">
                    <p className="text-sm font-medium text-ink">
                      {order.customer.name.trim() || 'Sin nombre'}
                    </p>
                    {order.customer.phone?.trim() && (
                      <p className="mono-num mt-0.5 text-xs text-muted">{order.customer.phone}</p>
                    )}
                    <p className="mono-meta mt-1.5 text-[10px] text-muted">
                      {order.customer.delivery ?? 'A coordinar'}
                      {order.customer.location.trim() && ` · ${order.customer.location}`}
                      {' · Pago: '}
                      {order.customer.payment ?? 'A coordinar'}
                    </p>
                    {order.customer.notes.trim() && (
                      <p className="mt-1.5 max-w-xs text-xs text-muted">
                        &ldquo;{order.customer.notes}&rdquo;
                      </p>
                    )}
                  </td>

                  <td className="border-r border-hairline px-4 py-4">
                    <ul className="space-y-1.5">
                      {order.items.map((item) => (
                        <li key={`${order.id}-${item.sku}`} className="text-xs text-ink">
                          <span className="mono-meta text-[11px] text-accent">{item.sku}</span>
                          <span className="mx-1.5 text-muted">·</span>
                          <span>{item.name}</span>
                          <span className="mono-num ml-1.5 text-muted">× {item.quantity}</span>
                        </li>
                      ))}
                    </ul>
                  </td>

                  <td className="border-r border-hairline px-4 py-4 text-right">
                    <p className="mono-num text-xs font-medium text-ink">
                      {formatMoney(order.total)}
                    </p>
                  </td>

                  <td className="px-4 py-4 sm:px-6">
                    <div
                      className="inline-flex border border-hairline bg-surface"
                      role="group"
                      aria-label={`Cambiar estado del pedido ${order.id}`}
                    >
                      {ORDER_STATUSES.map((status, index) => {
                        const isActive = order.status === status;
                        return (
                          <button
                            key={status}
                            type="button"
                            onClick={() => onChangeOrderStatus(order.id, status)}
                            aria-pressed={isActive}
                            className={`mono-meta px-2.5 py-1.5 text-[10px] transition-colors duration-150 ${
                              index > 0 ? 'border-l border-hairline' : ''
                            } ${
                              isActive
                                ? 'bg-ink text-surface'
                                : 'text-muted hover:bg-elevated hover:text-ink'
                            }`}
                          >
                            {status}
                          </button>
                        );
                      })}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
