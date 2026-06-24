import { Link } from "@tanstack/react-router";
import { Gauge, Fuel, Cog } from "lucide-react";
import type { Vehicle } from "@/lib/vehicles";
import { formatMiles, formatPrice } from "@/lib/vehicles";

export function VehicleCard({ v }: { v: Vehicle }) {
  return (
    <Link
      to="/vehicles/$id"
      params={{ id: v.id }}
      className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card shadow-card transition-all hover:-translate-y-1 hover:shadow-elegant"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        <img
          src={v.image}
          alt={`${v.year} ${v.make} ${v.model}`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute left-3 top-3 flex flex-wrap gap-2">
          {v.certified && <span className="rounded-full bg-brand-navy px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-primary-foreground">Certified</span>}
          {v.newArrival && <span className="rounded-full bg-brand-red px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-accent-foreground">New Arrival</span>}
        </div>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{v.year} · {v.bodyStyle}</div>
        <h3 className="mt-1 font-display text-xl font-bold leading-tight">{v.make} {v.model}</h3>
        <p className="text-sm text-muted-foreground">{v.trim}</p>
        <div className="mt-4 grid grid-cols-3 gap-2 border-y border-border py-3 text-xs text-muted-foreground">
          <div className="flex items-center gap-1.5"><Gauge className="h-3.5 w-3.5" />{formatMiles(v.mileage)}</div>
          <div className="flex items-center gap-1.5"><Cog className="h-3.5 w-3.5" />{v.drivetrain}</div>
          <div className="flex items-center gap-1.5"><Fuel className="h-3.5 w-3.5" />{v.fuel}</div>
        </div>
        <div className="mt-4 flex items-end justify-between">
          <span className="font-display text-2xl font-bold text-foreground">{formatPrice(v.price)}</span>
          <span className="text-sm font-semibold text-brand-red transition-transform group-hover:translate-x-1">View →</span>
        </div>
      </div>
    </Link>
  );
}