import { createFileRoute, Link, notFound, useRouter } from "@tanstack/react-router";
import { useState } from "react";
import { Calendar, Calculator, MessageSquare, MessageCircle, Mail, Heart, Share2, Check, Gauge, Fuel, Cog, Palette } from "lucide-react";
import { VEHICLES, formatMiles, formatPrice, getVehicle } from "@/lib/vehicles";
import { VehicleCard } from "@/components/vehicle-card";
import { Vehicle360Viewer } from "@/components/vehicle-360-viewer";
import { mailLink, waLink } from "@/lib/contact";
import { openLiveChat } from "@/components/live-chat";

export const Route = createFileRoute("/vehicles/$id")({
  loader: ({ params }) => {
    const v = getVehicle(params.id);
    if (!v) throw notFound();
    return { vehicle: v };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.vehicle.year} ${loaderData.vehicle.make} ${loaderData.vehicle.model} — AutoNation` },
          { name: "description", content: `${loaderData.vehicle.year} ${loaderData.vehicle.make} ${loaderData.vehicle.model} ${loaderData.vehicle.trim} — ${formatPrice(loaderData.vehicle.price)} at AutoNation Dealership.` },
          { property: "og:image", content: loaderData.vehicle.image },
        ]
      : [],
  }),
  errorComponent: ErrorBox,
  notFoundComponent: () => <ErrorBox />,
  component: VehiclePage,
});

function ErrorBox() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-32 text-center">
      <h1 className="font-display text-4xl font-bold">Vehicle not found</h1>
      <p className="mt-3 text-muted-foreground">It may have been sold. Browse our current inventory.</p>
      <Link to="/inventory" className="mt-6 inline-block rounded-md bg-gradient-accent px-6 py-3 font-semibold text-accent-foreground">Browse Inventory</Link>
    </div>
  );
}

function VehiclePage() {
  const { vehicle: v } = Route.useLoaderData();
  const router = useRouter();
  const similar = VEHICLES.filter((x) => x.id !== v.id && x.bodyStyle === v.bodyStyle).slice(0, 3);
  const title = `${v.year} ${v.make} ${v.model} ${v.trim}`;
  const waMsg = `Hi! I'm interested in the ${title} (VIN: ${v.vin}, ${formatPrice(v.price)}). Is it still available?`;
  const emailBody = `Hello,\n\nI'd like more information about the ${title}.\nVIN: ${v.vin}\nPrice: ${formatPrice(v.price)}\n\nThank you!`;

  const [saved, setSaved] = useState(false);
  const [view, setView] = useState<"photo" | "360">("photo");

  return (
    <>
      <section className="border-b border-border bg-card">
        <div className="mx-auto max-w-7xl px-4 py-6 text-sm lg:px-8">
          <button onClick={() => router.history.back()} className="text-muted-foreground hover:text-foreground">← Back</button>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <div className="mb-3 inline-flex rounded-full border border-border bg-card p-1 text-xs font-semibold">
              <button
                onClick={() => setView("photo")}
                className={`rounded-full px-4 py-1.5 transition ${view === "photo" ? "bg-foreground text-background" : "text-muted-foreground"}`}
              >
                Photos
              </button>
              <button
                onClick={() => setView("360")}
                className={`rounded-full px-4 py-1.5 transition ${view === "360" ? "bg-gradient-accent text-accent-foreground" : "text-muted-foreground"}`}
              >
                360° View
              </button>
            </div>
            {view === "360" ? (
              <Vehicle360Viewer image={v.image} alt={title} />
            ) : (
              <div className="overflow-hidden rounded-2xl border border-border bg-muted shadow-elegant">
                <img src={v.image} alt={title} className="aspect-[4/3] w-full object-cover" />
              </div>
            )}
            <div className="mt-4 grid grid-cols-4 gap-3">
              {[v.image, v.image, v.image, v.image].map((src, i) => (
                <button
                  key={i}
                  onClick={() => setView("photo")}
                  className="overflow-hidden rounded-md border border-border bg-muted"
                >
                  <img src={src} alt="" className="aspect-[4/3] w-full object-cover opacity-90 hover:opacity-100" />
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex flex-wrap gap-2">
              {v.certified && <span className="rounded-full bg-brand-navy px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary-foreground">Certified</span>}
              {v.newArrival && <span className="rounded-full bg-brand-red px-3 py-1 text-xs font-semibold uppercase tracking-wider text-accent-foreground">New Arrival</span>}
            </div>
            <h1 className="mt-3 font-display text-4xl font-bold leading-tight">{title}</h1>
            <p className="mt-1 text-muted-foreground">{v.bodyStyle} · VIN: {v.vin}</p>

            <div className="mt-6 rounded-xl border border-border bg-card p-6 shadow-card">
              <div className="flex items-end justify-between">
                <div>
                  <div className="text-xs uppercase tracking-widest text-muted-foreground">Our Price</div>
                  <div className="font-display text-4xl font-bold">{formatPrice(v.price)}</div>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => setSaved(!saved)} aria-label="Save" className={`grid h-10 w-10 place-items-center rounded-md border border-border ${saved ? "bg-brand-red text-accent-foreground" : "bg-background"}`}>
                    <Heart className={`h-4 w-4 ${saved ? "fill-current" : ""}`} />
                  </button>
                  <button aria-label="Share" className="grid h-10 w-10 place-items-center rounded-md border border-border bg-background">
                    <Share2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <div className="mt-5 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => openLiveChat()}
                  className="flex items-center justify-center gap-2 rounded-md bg-gradient-accent px-4 py-3 text-sm font-semibold text-accent-foreground shadow-elegant"
                >
                  <MessageSquare className="h-4 w-4" /> Live Chat
                </button>
                <a href={waLink(waMsg)} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 rounded-md bg-[#25D366] px-4 py-3 text-sm font-semibold text-white">
                  <MessageCircle className="h-4 w-4" /> WhatsApp
                </a>
                <a href={mailLink(`Inquiry: ${title}`, emailBody)} className="flex items-center justify-center gap-2 rounded-md border border-border bg-background px-4 py-3 text-sm font-semibold">
                  <Mail className="h-4 w-4" /> Email
                </a>
                <Link to="/contact" className="flex items-center justify-center gap-2 rounded-md border border-border bg-background px-4 py-3 text-sm font-semibold">
                  <Calendar className="h-4 w-4" /> Test Drive
                </Link>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3 text-sm">
              <Link to="/financing" className="flex items-center gap-2 rounded-md border border-border bg-card p-4 hover:border-brand-red"><Calculator className="h-4 w-4 text-brand-red" /> Financing Calculator</Link>
              <Link to="/trade-in" className="flex items-center gap-2 rounded-md border border-border bg-card p-4 hover:border-brand-red"><Cog className="h-4 w-4 text-brand-red" /> Trade-In Estimate</Link>
            </div>
          </div>
        </div>

        {/* SPECS */}
        <div className="mt-16 grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-2xl font-bold">Specifications</h2>
            <dl className="mt-6 grid grid-cols-2 gap-y-4 rounded-xl border border-border bg-card p-6 text-sm">
              <Spec icon={<Gauge className="h-4 w-4" />} l="Mileage" v={formatMiles(v.mileage)} />
              <Spec icon={<Fuel className="h-4 w-4" />} l="Fuel" v={v.fuel} />
              <Spec icon={<Cog className="h-4 w-4" />} l="Transmission" v={v.transmission} />
              <Spec icon={<Cog className="h-4 w-4" />} l="Drivetrain" v={v.drivetrain} />
              <Spec icon={<Cog className="h-4 w-4" />} l="Engine" v={v.engine} />
              <Spec icon={<Palette className="h-4 w-4" />} l="Exterior" v={v.exterior} />
              <Spec icon={<Palette className="h-4 w-4" />} l="Interior" v={v.interior} />
              <Spec icon={<Cog className="h-4 w-4" />} l="Body Style" v={v.bodyStyle} />
            </dl>
          </div>
          <div>
            <h2 className="font-display text-2xl font-bold">Features & Equipment</h2>
            <ul className="mt-6 grid grid-cols-1 gap-3 rounded-xl border border-border bg-card p-6 text-sm sm:grid-cols-2">
              {v.features.map((f: string) => (
                <li key={f} className="flex items-center gap-2"><Check className="h-4 w-4 text-brand-red" /> {f}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {similar.length > 0 && (
        <section className="bg-secondary">
          <div className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
            <h2 className="font-display text-3xl font-bold">Similar Vehicles</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {similar.map((s) => <VehicleCard key={s.id} v={s} />)}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

function Spec({ icon, l, v }: { icon: React.ReactNode; l: string; v: string }) {
  return (
    <>
      <dt className="flex items-center gap-2 text-muted-foreground">{icon}{l}</dt>
      <dd className="text-right font-medium">{v}</dd>
    </>
  );
}