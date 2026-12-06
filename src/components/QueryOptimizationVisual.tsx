import { useState } from 'react';

export default function QueryOptimizationVisual() {
  const [viewMode, setViewMode] = useState<'compare' | 'before' | 'after'>('compare');

  return (
    <div className="rounded-xl border border-[rgba(148,163,184,0.16)] bg-[#080B12] p-5">
      <div className="flex flex-col gap-3 border-b border-[rgba(148,163,184,0.14)] pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h4 className="font-display text-base font-semibold text-[#F8FAFC]">
            Illustrative Before vs. After Query Execution Pattern
          </h4>
          <p className="mt-1 text-xs text-[#9AA7BD]">
            Educational example demonstrating N+1 round-trips versus JOIN FETCH &amp; indexed lookups
            (no fabricated benchmark timings).
          </p>
        </div>

        <div
          role="group"
          aria-label="Query comparison view"
          className="inline-flex items-center gap-1 self-start rounded-lg border border-[rgba(148,163,184,0.18)] bg-[#0E1420] p-1"
        >
          {(['compare', 'before', 'after'] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setViewMode(mode)}
              className={`min-h-[32px] rounded-md px-2.5 py-1 text-xs font-medium capitalize transition-colors whitespace-nowrap shrink-0 ${
                viewMode === mode
                  ? 'bg-[#3B82F6] text-white'
                  : 'text-[#9AA7BD] hover:text-white'
              }`}
            >
              {mode === 'compare' ? 'Side-by-Side' : mode}
            </button>
          ))}
        </div>
      </div>

      <div
        className={`mt-4 grid gap-4 ${
          viewMode === 'compare' ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1'
        }`}
      >
        {(viewMode === 'compare' || viewMode === 'before') && (
          <div className="rounded-lg border border-amber-500/25 bg-[#0E1420] p-4">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-xs font-medium text-amber-300">
                Before · N+1 Lazy Fetch + Unindexed Filter
              </span>
              <span className="font-mono text-xs text-[#9AA7BD]">1 + N queries</span>
            </div>

            <pre className="mt-3 overflow-x-auto rounded-md bg-[#06090F] p-3 font-mono text-xs leading-relaxed text-[#CBD5E1]">
{`-- Query 1: Fetch N parent records (seq scan if unindexed)
SELECT id, customer_id, status
FROM orders
WHERE status = 'PENDING';

-- Queries 2..N+1: Triggered inside loop per order
SELECT id, order_id, sku, qty FROM order_items WHERE order_id = ?;
SELECT id, order_id, sku, qty FROM order_items WHERE order_id = ?;
-- ... repeated N times`}
            </pre>

            <div className="mt-3 space-y-1.5 text-xs text-[#9AA7BD]">
              <p>
                <span className="font-medium text-amber-300">Issue:</span> Accessing a lazy{' '}
                <code className="text-[#E2E8F0]">@OneToMany</code> collection inside a loop fires
                one extra SQL round-trip per parent record, compounding network overhead and DB load.
              </p>
            </div>
          </div>
        )}

        {(viewMode === 'compare' || viewMode === 'after') && (
          <div className="rounded-lg border border-emerald-500/25 bg-[#0E1420] p-4">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-xs font-medium text-emerald-300">
                After · Targeted JOIN FETCH + Composite Index
              </span>
              <span className="font-mono text-xs text-[#9AA7BD]">Bounded query</span>
            </div>

            <pre className="mt-3 overflow-x-auto rounded-md bg-[#06090F] p-3 font-mono text-xs leading-relaxed text-[#CBD5E1]">
{`-- Index supports selective status filtering & join lookup
CREATE INDEX idx_orders_status ON orders (status);
CREATE INDEX idx_order_items_order_id ON order_items (order_id);

-- Single consolidated query (or DTO projection)
SELECT o.id, o.customer_id, o.status, i.sku, i.qty
FROM orders o
LEFT JOIN order_items i ON i.order_id = o.id
WHERE o.status = 'PENDING';`}
            </pre>

            <div className="mt-3 space-y-1.5 text-xs text-[#9AA7BD]">
              <p>
                <span className="font-medium text-emerald-300">Improvement:</span> Replaces N+1
                round-trips with a consolidated fetch strategy and indexed predicate lookup,
                reducing redundant database round-trips.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
