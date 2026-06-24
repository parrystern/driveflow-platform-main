import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Camera, Upload, Check, DollarSign } from "lucide-react";
import { mailLink } from "@/lib/contact";

export const Route = createFileRoute("/trade-in")({
  head: () => ({
    meta: [
      { title: "Trade-In Valuation — AutoNation Dealership" },
      { name: "description", content: "Get an instant trade-in estimate. Upload photos and book an inspection in minutes." },
    ],
  }),
  component: TradeIn,
});

function TradeIn() {
  const [estimate, setEstimate] = useState<number | null>(null);
  return (
    <>
      <section className="border-b border-border bg-brand-navy text-primary-foreground">
        <div className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
          <h1 className="font-display text-4xl font-bold lg:text-5xl">What's your car worth?</h1>
          <p className="mt-3 max-w-xl text-primary-foreground/75">Get an instant estimate, then book a 15-minute inspection to lock in your final offer.</p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-16 lg:grid-cols-[1.3fr_1fr] lg:px-8">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const f = new FormData(e.currentTarget);
            const year = Number(f.get("year"));
            const miles = Number(f.get("mileage"));
            const cond = String(f.get("condition"));
            const condFactor = cond === "Excellent" ? 1 : cond === "Good" ? 0.85 : cond === "Fair" ? 0.7 : 0.55;
            const base = Math.max(2000, 35000 - (2025 - year) * 2200 - miles * 0.08) * condFactor;
            setEstimate(Math.round(base / 100) * 100);
          }}
          className="rounded-2xl border border-border bg-card p-8 shadow-card"
        >
          <h2 className="font-display text-2xl font-bold">Tell us about your car</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <Field name="year" label="Year" type="number" required />
            <Field name="make" label="Make" required />
            <Field name="model" label="Model" required />
            <Field name="trim" label="Trim" />
            <Field name="mileage" label="Mileage" type="number" required />
            <label className="flex flex-col gap-1.5 text-sm">
              <span className="font-medium">Condition</span>
              <select name="condition" required className="rounded-md border border-input bg-background px-3 py-2.5">
                <option>Excellent</option><option>Good</option><option>Fair</option><option>Poor</option>
              </select>
            </label>
            <Field name="vin" label="VIN (optional)" full />

            <div className="sm:col-span-2 rounded-md border border-dashed border-border bg-muted/40 p-6 text-center">
              <Camera className="mx-auto h-6 w-6 text-muted-foreground" />
              <p className="mt-2 text-sm font-medium">Upload up to 6 photos</p>
              <p className="text-xs text-muted-foreground">Front, back, sides, interior, dash, odometer</p>
              <label className="mt-3 inline-flex cursor-pointer items-center gap-2 rounded-md border border-input bg-background px-4 py-2 text-sm font-medium">
                <Upload className="h-4 w-4" /> Choose Files
                <input type="file" multiple accept="image/*" className="hidden" />
              </label>
            </div>

            <button className="sm:col-span-2 rounded-md bg-gradient-accent px-4 py-3 font-semibold text-accent-foreground shadow-elegant transition-transform hover:scale-[1.02]">
              Get Instant Estimate
            </button>
          </div>
        </form>

        <div className="space-y-6">
          {estimate !== null ? (
            <div className="rounded-2xl border border-border bg-card p-8 shadow-card">
              <div className="text-xs uppercase tracking-widest text-brand-red font-semibold">Your Estimate</div>
              <div className="mt-2 font-display text-5xl font-bold">${estimate.toLocaleString()}</div>
              <p className="mt-3 text-sm text-muted-foreground">Based on the info you provided. Final offer confirmed at inspection.</p>
              <a href={mailLink("Schedule Trade-In Inspection", `Estimated value: $${estimate.toLocaleString()}`)} className="mt-6 inline-block rounded-md bg-gradient-accent px-6 py-3 font-semibold text-accent-foreground shadow-elegant">
                Book Inspection
              </a>
            </div>
          ) : (
            <div className="rounded-2xl border border-border bg-card p-8 shadow-card">
              <DollarSign className="h-8 w-8 text-brand-red" />
              <h3 className="mt-3 font-display text-2xl font-bold">Top dollar for your trade.</h3>
              <p className="mt-2 text-muted-foreground">We pay above market — and we beat Carvana, KBB Instant, and CarMax offers when we can.</p>
            </div>
          )}

          <ul className="space-y-3 rounded-2xl border border-border bg-card p-8 shadow-card text-sm">
            {["No obligation to buy from us", "Pay off your existing loan", "$2,500 trade-in bonus on qualifying vehicles", "Free 15-minute inspection"].map((b) => (
              <li key={b} className="flex gap-2"><Check className="h-4 w-4 text-brand-red mt-0.5 shrink-0" /> {b}</li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

function Field({ name, label, type = "text", full, required }: { name: string; label: string; type?: string; full?: boolean; required?: boolean }) {
  return (
    <label className={`flex flex-col gap-1.5 text-sm ${full ? "sm:col-span-2" : ""}`}>
      <span className="font-medium">{label}</span>
      <input name={name} type={type} required={required} className="rounded-md border border-input bg-background px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-brand-red" />
    </label>
  );
}