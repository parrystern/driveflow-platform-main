import { createFileRoute, Link } from "@tanstack/react-router";
import { Search, ShieldCheck, Sparkles, BadgeCheck, Car, Wrench, HandCoins, Star } from "lucide-react";
import heroImg from "@/assets/hero-car.jpg";
import { VEHICLES } from "@/lib/vehicles";
import { VehicleCard } from "@/components/vehicle-card";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "AutoNation Dealership — Premium Cars in Mobile, AL" },
      { name: "description", content: "Shop certified pre-owned and new vehicles in Mobile, Alabama. Financing, trade-ins, and concierge service from AutoNation Dealership." },
      { property: "og:title", content: "AutoNation Dealership — Premium Cars in Mobile, AL" },
      { property: "og:description", content: "Certified inventory, instant financing, and expert trade-in valuations." },
    ],
  }),
  component: Index,
});

function Index() {
  const featured = VEHICLES.filter((v) => v.featured);
  const newArrivals = VEHICLES.filter((v) => v.newArrival);
  const certified = VEHICLES.filter((v) => v.certified);
  return (
    <>
      {/* HERO */}
      <section className="relative isolate overflow-hidden">
        <img src={heroImg} alt="" className="absolute inset-0 h-full w-full object-cover" width={1920} height={1080} />
        <div className="absolute inset-0 bg-gradient-hero" />
        <div className="relative mx-auto flex min-h-[640px] max-w-7xl flex-col justify-center px-4 py-24 text-primary-foreground lg:px-8">
          <div className="max-w-2xl animate-fade-up">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-3 py-1 text-xs font-medium uppercase tracking-widest backdrop-blur">
              <Sparkles className="h-3.5 w-3.5 text-brand-red" /> Mobile, Alabama
            </span>
            <h1 className="mt-6 font-display text-5xl font-bold leading-[1.05] sm:text-6xl lg:text-7xl">
              Drive home<br />the <span className="text-brand-red">extraordinary.</span>
            </h1>
            <p className="mt-6 max-w-lg text-lg text-primary-foreground/80">
              Hand-selected certified vehicles, transparent pricing, and concierge financing — all in one place.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/inventory" className="rounded-md bg-gradient-accent px-6 py-3 font-semibold text-accent-foreground shadow-elegant transition-transform hover:scale-[1.02]">
                Browse Inventory
              </Link>
              <Link to="/financing" className="rounded-md border border-white/30 bg-white/5 px-6 py-3 font-semibold text-primary-foreground backdrop-blur transition-colors hover:bg-white/10">
                Get Pre-Approved
              </Link>
            </div>
          </div>

          {/* Search bar */}
          <SearchBar />
        </div>
      </section>

      {/* STATS */}
      <section className="border-y border-border bg-card">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-10 lg:grid-cols-4 lg:px-8">
          {[
            { n: "12,500+", l: "Vehicles Sold" },
            { n: "4.9★", l: "Customer Rating" },
            { n: "150+", l: "In Stock Now" },
            { n: "20 yrs", l: "In Business" },
          ].map((s) => (
            <div key={s.l} className="text-center">
              <div className="font-display text-3xl font-bold text-foreground lg:text-4xl">{s.n}</div>
              <div className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURED */}
      <Section title="Featured Vehicles" subtitle="Hand-picked by our specialists this week" link="/inventory">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((v) => <VehicleCard key={v.id} v={v} />)}
        </div>
      </Section>

      {/* WHY US */}
      <section className="bg-brand-navy text-primary-foreground">
        <div className="mx-auto max-w-7xl px-4 py-20 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="font-display text-4xl font-bold lg:text-5xl">A dealership <span className="text-brand-red">built on trust.</span></h2>
              <p className="mt-6 text-primary-foreground/75">From the first hello to the keys in your hand, we keep things transparent, fair, and human.</p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2">
              {[
                { Icon: ShieldCheck, t: "Certified Quality", d: "150-point inspection on every vehicle." },
                { Icon: BadgeCheck, t: "Best Price Guarantee", d: "We'll match any verified competitor offer." },
                { Icon: HandCoins, t: "Instant Financing", d: "Pre-approval in under 60 seconds." },
                { Icon: Wrench, t: "Lifetime Service", d: "Complimentary inspections for every owner." },
              ].map(({ Icon, t, d }) => (
                <div key={t} className="rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur">
                  <Icon className="h-6 w-6 text-brand-red" />
                  <h3 className="mt-3 font-display text-lg font-bold">{t}</h3>
                  <p className="mt-1 text-sm text-primary-foreground/70">{d}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Section title="New Arrivals" subtitle="Fresh on the lot this week" link="/inventory">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {newArrivals.map((v) => <VehicleCard key={v.id} v={v} />)}
        </div>
      </Section>

      <Section title="Certified Pre-Owned" subtitle="Inspected, warrantied, and ready to drive" link="/inventory">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {certified.map((v) => <VehicleCard key={v.id} v={v} />)}
        </div>
      </Section>

      {/* PROMOS */}
      <section className="bg-secondary">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-20 md:grid-cols-3 lg:px-8">
          {[
            { t: "0% APR Financing", d: "On select certified models for 60 months.", cta: "Get Pre-Approved", to: "/financing" },
            { t: "$2,500 Trade-In Bonus", d: "Above market value on qualifying trades.", cta: "Value My Car", to: "/trade-in" },
            { t: "Schedule a Test Drive", d: "Book a no-pressure test drive in 60 seconds.", cta: "Book Now", to: "/contact" },
          ].map((p) => (
            <div key={p.t} className="rounded-xl border border-border bg-card p-8 shadow-card">
              <h3 className="font-display text-2xl font-bold">{p.t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{p.d}</p>
              <Link to={p.to} className="mt-6 inline-block font-semibold text-brand-red">{p.cta} →</Link>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="mx-auto max-w-7xl px-4 py-20 lg:px-8">
        <h2 className="font-display text-4xl font-bold">What our customers say</h2>
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {[
            { n: "Marcus L.", t: "Best dealership experience I've ever had. The team was patient, honest, and got me a great rate.", c: "Bought a Marquise S500" },
            { n: "Priya R.", t: "Their certified inspection process gave me total peace of mind. The car is flawless.", c: "Bought an Aurelia Apex GT" },
            { n: "Daniel K.", t: "Trade-in was seamless and they beat my Carvana offer by $1,800. Highly recommend.", c: "Traded in & bought a Lumen EV" },
          ].map((r) => (
            <div key={r.n} className="rounded-xl border border-border bg-card p-7 shadow-card">
              <div className="flex gap-1 text-brand-gold">{[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}</div>
              <p className="mt-4 text-foreground/90">"{r.t}"</p>
              <div className="mt-6 border-t border-border pt-4">
                <div className="font-semibold">{r.n}</div>
                <div className="text-xs text-muted-foreground">{r.c}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="relative isolate overflow-hidden bg-brand-navy-deep py-24 text-primary-foreground">
        <div className="absolute inset-0 bg-gradient-hero opacity-50" />
        <div className="relative mx-auto max-w-4xl px-4 text-center lg:px-8">
          <Car className="mx-auto h-10 w-10 text-brand-red" />
          <h2 className="mt-6 font-display text-4xl font-bold lg:text-5xl">Ready to find your next car?</h2>
          <p className="mt-4 text-primary-foreground/75">Visit our showroom in Mobile, AL — or shop the full inventory online.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/inventory" className="rounded-md bg-gradient-accent px-6 py-3 font-semibold text-accent-foreground shadow-elegant">View Inventory</Link>
            <Link to="/contact" className="rounded-md border border-white/30 bg-white/5 px-6 py-3 font-semibold backdrop-blur hover:bg-white/10">Get Directions</Link>
          </div>
        </div>
      </section>
    </>
  );
}

function Section({ title, subtitle, link, children }: { title: string; subtitle?: string; link?: string; children: React.ReactNode }) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-4xl font-bold">{title}</h2>
          {subtitle && <p className="mt-2 text-muted-foreground">{subtitle}</p>}
        </div>
        {link && <Link to={link} className="text-sm font-semibold text-brand-red">View all →</Link>}
      </div>
      <div className="mt-10">{children}</div>
    </section>
  );
}

function SearchBar() {
  return (
    <form
      onSubmit={(e) => { e.preventDefault(); window.location.href = "/inventory"; }}
      className="relative mt-12 grid w-full max-w-4xl grid-cols-1 gap-2 rounded-xl border border-white/15 bg-white/10 p-3 backdrop-blur-xl sm:grid-cols-2 lg:grid-cols-5"
    >
      <input className="rounded-md bg-white/5 px-4 py-3 text-sm text-primary-foreground placeholder:text-primary-foreground/50 focus:outline-none focus:ring-2 focus:ring-brand-red" placeholder="Make" />
      <input className="rounded-md bg-white/5 px-4 py-3 text-sm text-primary-foreground placeholder:text-primary-foreground/50 focus:outline-none focus:ring-2 focus:ring-brand-red" placeholder="Model" />
      <input className="rounded-md bg-white/5 px-4 py-3 text-sm text-primary-foreground placeholder:text-primary-foreground/50 focus:outline-none focus:ring-2 focus:ring-brand-red" placeholder="Year" />
      <input className="rounded-md bg-white/5 px-4 py-3 text-sm text-primary-foreground placeholder:text-primary-foreground/50 focus:outline-none focus:ring-2 focus:ring-brand-red" placeholder="Max Price" />
      <button className="flex items-center justify-center gap-2 rounded-md bg-gradient-accent px-4 py-3 text-sm font-semibold text-accent-foreground shadow-elegant transition-transform hover:scale-[1.02]">
        <Search className="h-4 w-4" /> Search
      </button>
    </form>
  );
}
