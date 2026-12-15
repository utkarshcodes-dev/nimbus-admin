// Nimbus addition: a full orders manager — filters, sorting, pagination, bulk actions,
// CSV export and an order-detail drawer with a status timeline.
import { PageBreadcrumb } from "@/components/shared/page-breadcrumb";
import { PageMeta } from "@/components/shared/page-meta";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { cn } from "@/utils";
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router";
import { ORDERS, inr, type Order, type OrderStatus } from "./data";

const STATUSES: (OrderStatus | "all")[] = ["all", "pending", "processing", "shipped", "delivered", "cancelled"];
const TONE: Record<OrderStatus, string> = {
  pending: "bg-amber-50 text-amber-600 dark:bg-amber-500/15 dark:text-orange-400",
  processing: "bg-sky-50 text-sky-600 dark:bg-sky-500/15 dark:text-sky-400",
  shipped: "bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-400",
  delivered: "bg-green-50 text-green-600 dark:bg-green-500/15 dark:text-green-500",
  cancelled: "bg-red-50 text-red-600 dark:bg-red-500/15 dark:text-red-500",
};
const NEXT: Partial<Record<OrderStatus, OrderStatus>> = { pending: "processing", processing: "shipped", shipped: "delivered" };
type SortKey = "placedAt" | "total" | "customer" | "id";
const PAGE = 10;

function StatusPill({ s }: { s: OrderStatus }) {
  return <span className={cn("inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium capitalize", TONE[s])}><i className="size-1.5 rounded-full bg-current" />{s}</span>;
}

export default function OrdersPage() {
  const [params, setParams] = useSearchParams();
  const [orders, setOrders] = useState<Order[]>(ORDERS);
  const [tab, setTab] = useState<OrderStatus | "all">("all");
  const [q, setQ] = useState(params.get("q") ?? "");
  const [sort, setSort] = useState<{ k: SortKey; dir: 1 | -1 }>({ k: "placedAt", dir: -1 });
  const [page, setPage] = useState(0);
  const [sel, setSel] = useState<Set<string>>(new Set());
  const [open, setOpen] = useState<string | null>(params.get("id"));
  const [toast, setToast] = useState("");

  useEffect(() => { const id = params.get("id"); if (id) setOpen(id); const qq = params.get("q"); if (qq !== null) setQ(qq); }, [params]);
  useEffect(() => setPage(0), [tab, q]);
  const flash = (t: string) => { setToast(t); setTimeout(() => setToast(""), 2200); };

  const filtered = useMemo(() => {
    const t = q.trim().toLowerCase();
    return orders
      .filter((o) => tab === "all" || o.status === tab)
      .filter((o) => !t || o.id.toLowerCase().includes(t) || o.customer.toLowerCase().includes(t) || o.city.toLowerCase().includes(t) || o.items.some((i) => i.name.toLowerCase().includes(t)))
      .sort((a, b) => {
        const k = sort.k;
        const v = k === "total" ? a.total - b.total : String(a[k]).localeCompare(String(b[k]));
        return v * sort.dir;
      });
  }, [orders, tab, q, sort]);
  const pages = Math.max(1, Math.ceil(filtered.length / PAGE));
  const rows = filtered.slice(page * PAGE, page * PAGE + PAGE);
  const counts = useMemo(() => Object.fromEntries(STATUSES.map((s) => [s, s === "all" ? orders.length : orders.filter((o) => o.status === s).length])), [orders]);
  const kpis = useMemo(() => {
    const live = orders.filter((o) => o.status !== "cancelled");
    const rev = live.reduce((s, o) => s + o.total, 0);
    return { rev, aov: rev / Math.max(1, live.length), toShip: orders.filter((o) => o.status === "processing" || o.status === "pending").length, cancelRate: (orders.filter((o) => o.status === "cancelled").length / orders.length) * 100 };
  }, [orders]);

  const advance = (ids: string[]) => {
    let n = 0;
    setOrders((os) => os.map((o) => {
      const nx = NEXT[o.status];
      if (!ids.includes(o.id) || !nx) return o;
      n++;
      return { ...o, status: nx, history: [...o.history, { status: nx, at: new Date().toISOString() }] };
    }));
    setTimeout(() => flash(n ? `Advanced ${n} order${n > 1 ? "s" : ""}` : "Nothing to advance"), 0);
    setSel(new Set());
  };
  const cancel = (id: string) => {
    setOrders((os) => os.map((o) => o.id === id ? { ...o, status: "cancelled", history: [...o.history, { status: "cancelled", at: new Date().toISOString() }] } : o));
    flash(`${id} cancelled`);
  };
  const exportCsv = () => {
    const head = "Order,Customer,Email,City,Items,Total,Status,Payment,Placed\n";
    const body = filtered.map((o) => [o.id, `"${o.customer}"`, o.email, o.city, `"${o.items.map((i) => `${i.qty}x ${i.name}`).join("; ")}"`, o.total, o.status, o.payment, o.placedAt.slice(0, 10)].join(",")).join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([head + body], { type: "text/csv" }));
    a.download = `orders-${tab}.csv`;
    a.click();
    flash(`Exported ${filtered.length} orders`);
  };
  const th = (k: SortKey, label: string, right?: boolean) => (
    <th className={cn("cursor-pointer px-4 py-3 text-xs font-medium whitespace-nowrap text-gray-500 select-none hover:text-gray-800 dark:text-gray-400 dark:hover:text-white", right ? "text-right" : "text-left")} onClick={() => setSort((s) => ({ k, dir: s.k === k ? (s.dir === 1 ? -1 : 1) : -1 }))}>
      {label} <span className="text-brand-500">{sort.k === k ? (sort.dir === 1 ? "↑" : "↓") : ""}</span>
    </th>
  );
  const detail = orders.find((o) => o.id === open);

  return (
    <div>
      <PageMeta title="Orders | Nimbus Admin" description="Manage orders with filters, bulk actions and CSV export." />
      <PageBreadcrumb pageTitle="Orders" />

      <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          ["Revenue (excl. cancelled)", inr(kpis.rev)],
          ["Average order value", inr(kpis.aov)],
          ["Waiting to ship", String(kpis.toShip)],
          ["Cancellation rate", kpis.cancelRate.toFixed(1) + "%"],
        ].map(([l, v], i) => (
          <div key={l} className="animate-[nb-rise_.5s_both] rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/3" style={{ animationDelay: i * 60 + "ms" }}>
            <p className="text-sm text-gray-500 dark:text-gray-400">{l}</p>
            <p className="mt-2 text-title-sm font-bold text-gray-800 dark:text-white/90">{v}</p>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/3">
        <div className="flex flex-col gap-3 border-b border-gray-200 p-4 lg:flex-row lg:items-center lg:justify-between dark:border-gray-800">
          <div className="flex gap-1 overflow-x-auto rounded-xl bg-gray-100 p-1 dark:bg-gray-900">
            {STATUSES.map((s) => (
              <button key={s} onClick={() => setTab(s)} className={cn("flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium whitespace-nowrap capitalize transition", tab === s ? "bg-white text-gray-900 shadow-theme-xs dark:bg-gray-800 dark:text-white" : "text-gray-500 hover:text-gray-800 dark:text-gray-400")}>
                {s}<span className="rounded-full bg-gray-200 px-1.5 text-xs dark:bg-white/10">{counts[s]}</span>
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <input value={q} onChange={(e) => { setQ(e.target.value); if (params.has("q")) setParams({}, { replace: true }); }} placeholder="Search order, customer, city, product…" className="h-10 w-full rounded-lg border border-gray-300 bg-transparent px-3 text-sm text-gray-800 outline-none placeholder:text-gray-400 focus:border-brand-300 focus:ring-3 focus:ring-brand-500/10 lg:w-72 dark:border-gray-700 dark:text-white/90" aria-label="Search orders" />
            <Button variant="outline" onClick={exportCsv}>Export CSV</Button>
          </div>
        </div>

        {sel.size > 0 && (
          <div className="flex items-center gap-3 border-b border-gray-200 bg-brand-50 px-4 py-2.5 text-sm dark:border-gray-800 dark:bg-brand-500/10">
            <b className="text-brand-700 dark:text-brand-300">{sel.size} selected</b>
            <Button size="xs" onClick={() => advance([...sel])}>Advance status</Button>
            <Button size="xs" variant="ghost" onClick={() => setSel(new Set())}>Clear</Button>
          </div>
        )}

        <div className="overflow-x-auto">
          <table className="w-full min-w-[860px]">
            <thead className="border-b border-gray-100 dark:border-gray-800">
              <tr>
                <th className="w-10 px-4"><input type="checkbox" aria-label="Select page" className="accent-brand-500" checked={rows.length > 0 && rows.every((r) => sel.has(r.id))} onChange={(e) => { const n = new Set(sel); rows.forEach((r) => (e.target.checked ? n.add(r.id) : n.delete(r.id))); setSel(n); }} /></th>
                {th("id", "Order")}
                {th("customer", "Customer")}
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400">Items</th>
                {th("placedAt", "Placed")}
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400">Status</th>
                {th("total", "Total", true)}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
              {rows.map((o) => (
                <tr key={o.id} className="cursor-pointer transition hover:bg-gray-50 dark:hover:bg-white/2" onClick={() => setOpen(o.id)}>
                  <td className="px-4" onClick={(e) => e.stopPropagation()}><input type="checkbox" className="accent-brand-500" aria-label={"Select " + o.id} checked={sel.has(o.id)} onChange={(e) => { const n = new Set(sel); if (e.target.checked) n.add(o.id); else n.delete(o.id); setSel(n); }} /></td>
                  <td className="px-4 py-3.5 text-sm font-medium text-gray-800 dark:text-white/90">{o.id}</td>
                  <td className="px-4 py-3.5"><p className="text-sm font-medium text-gray-800 dark:text-white/90">{o.customer}</p><p className="text-xs text-gray-500 dark:text-gray-400">{o.city}</p></td>
                  <td className="max-w-56 truncate px-4 py-3.5 text-sm text-gray-500 dark:text-gray-400">{o.items.map((i) => i.name).join(", ")}</td>
                  <td className="px-4 py-3.5 text-sm whitespace-nowrap text-gray-500 dark:text-gray-400">{new Date(o.placedAt).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}</td>
                  <td className="px-4 py-3.5"><StatusPill s={o.status} /></td>
                  <td className="px-4 py-3.5 text-right text-sm font-semibold text-gray-800 tabular-nums dark:text-white/90">{inr(o.total)}</td>
                </tr>
              ))}
              {!rows.length && <tr><td colSpan={7} className="px-4 py-16 text-center text-gray-500">No orders match these filters.</td></tr>}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-gray-200 px-4 py-3 text-sm text-gray-500 dark:border-gray-800 dark:text-gray-400">
          <span>{filtered.length ? `${page * PAGE + 1}–${Math.min(filtered.length, page * PAGE + PAGE)} of ${filtered.length}` : "0 results"}</span>
          <div className="flex items-center gap-1">
            <Button size="xs" variant="outline" disabled={page === 0} onClick={() => setPage((p) => p - 1)}>Prev</Button>
            {Array.from({ length: pages }, (_, i) => i).filter((i) => Math.abs(i - page) < 3 || i === 0 || i === pages - 1).map((i, k, arr) => (
              <span key={i} className="flex items-center gap-1">
                {k > 0 && i - arr[k - 1] > 1 && <span className="px-1">…</span>}
                <button onClick={() => setPage(i)} className={cn("size-8 rounded-lg text-sm", i === page ? "bg-brand-500 text-white" : "hover:bg-gray-100 dark:hover:bg-white/5")}>{i + 1}</button>
              </span>
            ))}
            <Button size="xs" variant="outline" disabled={page >= pages - 1} onClick={() => setPage((p) => p + 1)}>Next</Button>
          </div>
        </div>
      </div>

      <Sheet open={!!detail} onOpenChange={(o) => { if (!o) { setOpen(null); if (params.has("id")) setParams({}, { replace: true }); } }}>
        <SheetContent className="overflow-y-auto sm:max-w-md!">
          {detail && (
            <div className="space-y-6">
              <div>
                <p className="text-xs tracking-wider text-gray-500 uppercase">Order</p>
                <h3 className="text-title-sm font-bold text-gray-800 dark:text-white/90">{detail.id}</h3>
                <div className="mt-2 flex items-center gap-2"><StatusPill s={detail.status} /><span className="text-xs text-gray-500">{detail.payment}</span></div>
              </div>
              <div className="rounded-xl bg-gray-50 p-4 dark:bg-white/5">
                <p className="font-medium text-gray-800 dark:text-white/90">{detail.customer}</p>
                <p className="text-sm text-gray-500">{detail.email} · {detail.city}</p>
              </div>
              <div>
                <p className="mb-2 text-sm font-medium text-gray-800 dark:text-white/90">Items</p>
                <ul className="divide-y divide-gray-100 dark:divide-gray-800">
                  {detail.items.map((it, i) => <li key={i} className="flex justify-between py-2 text-sm"><span>{it.qty} × {it.name}</span><span className="tabular-nums">{inr(it.qty * it.price)}</span></li>)}
                </ul>
                <div className="mt-2 flex justify-between border-t border-gray-200 pt-3 font-semibold text-gray-800 dark:border-gray-800 dark:text-white/90"><span>Total</span><span>{inr(detail.total)}</span></div>
              </div>
              <div>
                <p className="mb-3 text-sm font-medium text-gray-800 dark:text-white/90">Timeline</p>
                <ol className="relative ms-2 border-s border-gray-200 dark:border-gray-800">
                  {detail.history.map((h, i) => (
                    <li key={i} className="ms-5 pb-4 last:pb-0">
                      <span className={cn("absolute -start-1.5 mt-1 size-3 rounded-full ring-4 ring-white dark:ring-gray-900", h.status === "cancelled" ? "bg-red-500" : "bg-brand-500")} />
                      <p className="text-sm font-medium capitalize text-gray-800 dark:text-white/90">{h.status}</p>
                      <p className="text-xs text-gray-500">{new Date(h.at).toLocaleString("en-IN", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}</p>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="flex gap-2">
                {NEXT[detail.status] && <Button onClick={() => advance([detail.id])}>Mark as {NEXT[detail.status]}</Button>}
                {detail.status !== "cancelled" && detail.status !== "delivered" && <Button variant="outline" onClick={() => cancel(detail.id)}>Cancel order</Button>}
              </div>
            </div>
          )}
        </SheetContent>
      </Sheet>

      {toast && <div className="fixed bottom-6 left-1/2 z-[200] -translate-x-1/2 animate-[nb-rise_.3s_both] rounded-xl bg-gray-900 px-4 py-2.5 text-sm font-medium text-white shadow-theme-lg dark:bg-white dark:text-gray-900">{toast}</div>}
    </div>
  );
}
