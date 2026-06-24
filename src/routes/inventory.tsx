import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { VEHICLES } from "@/lib/vehicles";
import { VehicleCard } from "@/components/vehicle-card";

export const Route = createFileRoute("/inventory")({
  head: () => ({
    meta: [
      { title: "Inventory — AutoNation Dealership" },
      { name: "description", content: "Browse our full inventory of certified pre-owned, new, and luxury vehicles." },
    ],
  }),
  component: Inventory,
});

const BODY = ["All", "SUV", "Sedan", "Coupe", "Truck", "Crossover"] as const;
const SORT = [
  { v: "featured", l: "Featured" },
  { v: "price-asc", l: "Price: Low to High" },
  { v: "price-desc", l: "Price: High to Low" },
  { v: "year-desc", l: "Newest" },
  { v: "miles-asc", l: "Lowest Mileage" },
];

function Inventory() {
  const [q, setQ] = useState("");
  const [body, setBody] = useState<(typeof BODY)[number]>("All");
  const [maxPrice, setMaxPrice] = useState(100000);
  const [sort, setSort] = useState("featured");

  const list = useMemo(() => {
    let arr = VEHICLES.filter((v) => {
      const matchesQ = q === "" || `${v.year} ${v.make} ${v.model} ${v.trim}`.toLowerCase().includes(q.toLowerCase());
      const matchesBody = body === "All" || v.bodyStyle === body;
      const matchesPrice = v.price <= maxPrice;
      return matchesQ && matchesBody && matchesPrice;
    });
    arr = [...arr];
    switch (sort) {
      case "price-asc": arr.sort((a, b) => a.price - b.price); break;
      case "price-desc": arr.sort((a, b) => b.price - a.price); break;
      case "year-desc": arr.sort((a, b) => b.year - a.year); break;
      case "miles-asc": arr.sort((a, b) => a.mileage - b.mileage); break;
    }
    return arr;
  }, [q, body, maxPrice, sort]);

  return (
    <>
      <section className="border-b border-border bg-brand-navy text-primary-foreground">
        <div className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
          <h1 className="font-display text-4xl font-bold lg:text-5xl">Our Inventory</h1>
          <p className="mt-3 text-primary-foreground/75">Explore {VEHICLES.length} hand-picked vehicles ready to drive home today.</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
        <div className="grid gap-3 rounded-xl border border-border bg-card p-4 shadow-card lg:grid-cols-[1fr_auto_auto_auto]">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search make, model, trim..." className="w-full rounded-md border border-input bg-background py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-brand-red" />
          </div>
          <select value={body} onChange={(e) => setBody(e.target.value as typeof body)} className="rounded-md border border-input bg-background px-3 py-2.5 text-sm">
            {BODY.map((b) => <option key={b}>{b}</option>)}
          </select>
          <div className="flex items-center gap-2 rounded-md border border-input bg-background px-3 py-2 text-sm">
            <SlidersHorizontal className="h-4 w-4 text-muted-foreground" />
            <span className="text-muted-foreground">Max</span>
            <input type="range" min={20000} max={100000} step={1000} value={maxPrice} onChange={(e) => setMaxPrice(Number(e.target.value))} className="accent-[oklch(0.55_0.22_25)]" />
            <span className="font-semibold tabular-nums">${(maxPrice / 1000).toFixed(0)}k</span>
          </div>
          <select value={sort} onChange={(e) => setSort(e.target.value)} className="rounded-md border border-input bg-background px-3 py-2.5 text-sm">
            {SORT.map((s) => <option key={s.v} value={s.v}>{s.l}</option>)}
          </select>
        </div>

        <p className="mt-6 text-sm text-muted-foreground">{list.length} vehicle{list.length === 1 ? "" : "s"} found</p>

        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((v) => <VehicleCard key={v.id} v={v} />)}
        </div>
        {list.length === 0 && (
          <div className="rounded-xl border border-dashed border-border bg-card p-16 text-center">
            <p className="text-muted-foreground">No vehicles match your filters.</p>
          </div>
        )}
      </section>
    </>
  );
}