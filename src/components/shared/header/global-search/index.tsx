// Nimbus addition: the template's header search was decorative — this makes it work.
// Ctrl/⌘+K focuses it; results cover every page in the sidebar plus orders by ID, customer or city.
import { navItems, othersItems } from "@/components/layout/app-layout/sidebar/data";
import { useTranslations } from "@/i18n";
import { SearchIcon } from "@/icons";
import { ORDERS, inr } from "@/pages/main/orders/data";
import { cn } from "@/utils";
import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router";

type Hit = { label: string; hint: string; to: string };

export default function GlobalSearch() {
  const t = useTranslations("sidebar.items");
  const nav = useNavigate();
  const input = useRef<HTMLInputElement>(null);
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [i, setI] = useState(0);

  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); input.current?.focus(); setOpen(true); }
    };
    document.addEventListener("keydown", k);
    return () => document.removeEventListener("keydown", k);
  }, []);

  const pages = useMemo<Hit[]>(() => [...navItems, ...othersItems].flatMap((n) => (n.subItems ? n.subItems.map((s) => ({ label: t(s.key), hint: t(n.key), to: s.path })) : n.path ? [{ label: t(n.key), hint: "Page", to: n.path }] : [])), [t]);

  const hits = useMemo<Hit[]>(() => {
    const s = q.trim().toLowerCase();
    if (!s) return pages.slice(0, 6);
    const p = pages.filter((x) => x.label.toLowerCase().includes(s));
    const o = ORDERS.filter((x) => x.id.toLowerCase().includes(s) || x.customer.toLowerCase().includes(s) || x.city.toLowerCase().includes(s))
      .slice(0, 5)
      .map((x) => ({ label: `${x.id} · ${x.customer}`, hint: `${inr(x.total)} · ${x.status}`, to: `/orders?id=${x.id}` }));
    const all: Hit[] = [...p.slice(0, 5), ...o];
    if (o.length) all.push({ label: `All orders matching “${q.trim()}”`, hint: "Orders", to: `/orders?q=${encodeURIComponent(q.trim())}` });
    return all;
  }, [q, pages]);

  const go = (h?: Hit) => { if (!h) return; nav(h.to); setOpen(false); setQ(""); input.current?.blur(); };

  return (
    <div className="relative xl:w-107.5">
      <div className="flex h-11 items-center gap-2 rounded-lg border border-gray-200 px-3 focus-within:border-brand-300 focus-within:ring-3 focus-within:ring-brand-500/10 dark:border-gray-800 dark:bg-white/3">
        <SearchIcon className="size-5 shrink-0 text-gray-500 dark:text-gray-400" />
        <input
          ref={input}
          value={q}
          onChange={(e) => { setQ(e.target.value); setI(0); setOpen(true); }}
          onFocus={() => setOpen(true)}
          onBlur={() => setTimeout(() => setOpen(false), 150)}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") { e.preventDefault(); setI((x) => Math.min(hits.length - 1, x + 1)); }
            if (e.key === "ArrowUp") { e.preventDefault(); setI((x) => Math.max(0, x - 1)); }
            if (e.key === "Enter") go(hits[i]);
            if (e.key === "Escape") { setOpen(false); input.current?.blur(); }
          }}
          placeholder="Search pages or orders…"
          aria-label="Search pages or orders"
          role="combobox"
          aria-expanded={open}
          className="h-full flex-1 border-0 bg-transparent p-0 text-sm text-gray-800 outline-none placeholder:text-gray-400 focus:ring-0 dark:text-white/90 dark:placeholder:text-white/30"
        />
        <kbd className="rounded-lg border border-gray-200 bg-gray-50 px-1.5 py-0.5 text-xs text-gray-500 dark:border-gray-800 dark:bg-white/3 dark:text-gray-400">⌘K</kbd>
      </div>
      {open && hits.length > 0 && (
        <ul role="listbox" className="absolute inset-x-0 top-12 z-[120] max-h-96 animate-[nb-rise_.18s_both] overflow-auto rounded-xl border border-gray-200 bg-white p-1.5 shadow-theme-lg dark:border-gray-800 dark:bg-gray-900">
          {!q && <li className="px-3 pt-1 pb-2 text-xs text-gray-400">Jump to</li>}
          {hits.map((h, k) => (
            <li key={h.to + k} role="option" aria-selected={k === i} onMouseDown={(e) => { e.preventDefault(); go(h); }} onMouseEnter={() => setI(k)}
              className={cn("flex cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2 text-sm", k === i ? "bg-brand-50 text-brand-700 dark:bg-brand-500/15 dark:text-brand-300" : "text-gray-700 dark:text-gray-300")}>
              <span className="truncate">{h.label}</span><span className="shrink-0 text-xs text-gray-400 capitalize">{h.hint}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
