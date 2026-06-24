import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Calculator, ShieldCheck, Zap, Check } from "lucide-react";
import { mailLink } from "@/lib/contact";

export const Route = createFileRoute("/financing")({
  head: () => ({
    meta: [
      { title: "Financing & Pre-Approval — AutoNation Dealership" },
      { name: "description", content: "Get pre-approved in 60 seconds. Calculate monthly payments and apply online." },
    ],
  }),
  component: Financing,
});

function Financing() {
  const [price, setPrice] = useState(45000);
  const [down, setDown] = useState(5000);
  const [term, setTerm] = useState(60);
  const [apr, setApr] = useState(5.9);

  const monthly = useMemo(() => {
    const principal = Math.max(0, price - down);
    const r = apr / 100 / 12;
    if (r === 0) return principal / term;
    return (principal * r) / (1 - Math.pow(1 + r, -term));
  }, [price, down, term, apr]);

  return (
    <>
      <section className="border-b border-border bg-brand-navy text-primary-foreground">
        <div className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
          <h1 className="font-display text-4xl font-bold lg:text-5xl">Financing made simple.</h1>
          <p className="mt-3 max-w-xl text-primary-foreground/75">Pre-approval in 60 seconds, competitive rates from 12+ lenders, and total transparency from the first quote.</p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-16 lg:grid-cols-[1.2fr_1fr] lg:px-8">
        {/* Calculator */}
        <div className="rounded-2xl border border-border bg-card p-8 shadow-card">
          <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-brand-red"><Calculator className="h-4 w-4" /> Payment Calculator</div>
          <h2 className="mt-2 font-display text-3xl font-bold">Estimate your monthly payment</h2>

          <div className="mt-8 space-y-6">
            <Slider label="Vehicle Price" value={price} setValue={setPrice} min={10000} max={150000} step={500} format={(v) => `$${v.toLocaleString()}`} />
            <Slider label="Down Payment" value={down} setValue={setDown} min={0} max={50000} step={500} format={(v) => `$${v.toLocaleString()}`} />
            <Slider label="Loan Term" value={term} setValue={setTerm} min={24} max={84} step={12} format={(v) => `${v} months`} />
            <Slider label="APR" value={apr} setValue={setApr} min={2} max={15} step={0.1} format={(v) => `${v.toFixed(1)}%`} />
          </div>

          <div className="mt-8 rounded-xl bg-gradient-accent p-6 text-accent-foreground shadow-elegant">
            <div className="text-xs uppercase tracking-widest opacity-80">Estimated Monthly</div>
            <div className="font-display text-5xl font-bold">${monthly.toFixed(0)}<span className="text-base font-medium opacity-80">/mo</span></div>
            <div className="mt-1 text-sm opacity-80">Financing ${(price - down).toLocaleString()} over {term} months at {apr}% APR</div>
          </div>
        </div>

        {/* Application */}
        <div className="rounded-2xl border border-border bg-card p-8 shadow-card">
          <h2 className="font-display text-2xl font-bold">Pre-Approval Application</h2>
          <p className="mt-1 text-sm text-muted-foreground">Soft pull only — won't affect your credit score.</p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const f = new FormData(e.currentTarget);
              const body = Object.fromEntries(f.entries());
              window.location.href = mailLink(
                "Pre-Approval Application",
                Object.entries(body).map(([k, v]) => `${k}: ${v}`).join("\n")
              );
            }}
            className="mt-6 grid gap-4 sm:grid-cols-2"
          >
            <Field name="firstName" label="First Name" />
            <Field name="lastName" label="Last Name" />
            <Field name="email" label="Email" type="email" full />
            <Field name="phone" label="Phone" type="tel" full />
            <Field name="employment" label="Employment Status" full />
            <Field name="income" label="Annual Income" type="number" full />
            <button className="sm:col-span-2 rounded-md bg-gradient-accent px-4 py-3 font-semibold text-accent-foreground shadow-elegant transition-transform hover:scale-[1.02]">
              Get Pre-Approved
            </button>
          </form>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-6 px-4 pb-20 md:grid-cols-3 lg:px-8">
        {[
          { Icon: Zap, t: "60-Second Approval", d: "Get a real decision instantly with our network of lenders." },
          { Icon: ShieldCheck, t: "Soft Credit Pull", d: "No impact to your credit score during pre-approval." },
          { Icon: Check, t: "Competitive Rates", d: "Rates as low as 2.9% APR for qualified buyers." },
        ].map(({ Icon, t, d }) => (
          <div key={t} className="rounded-xl border border-border bg-card p-6 shadow-card">
            <Icon className="h-6 w-6 text-brand-red" />
            <h3 className="mt-3 font-display text-lg font-bold">{t}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{d}</p>
          </div>
        ))}
      </section>
    </>
  );
}

function Slider({ label, value, setValue, min, max, step, format }: { label: string; value: number; setValue: (n: number) => void; min: number; max: number; step: number; format: (v: number) => string }) {
  return (
    <div>
      <div className="flex items-center justify-between text-sm">
        <span className="font-medium">{label}</span>
        <span className="font-display text-lg font-bold tabular-nums">{format(value)}</span>
      </div>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => setValue(Number(e.target.value))} className="mt-2 w-full accent-[oklch(0.55_0.22_25)]" />
    </div>
  );
}

function Field({ name, label, type = "text", full }: { name: string; label: string; type?: string; full?: boolean }) {
  return (
    <label className={`flex flex-col gap-1.5 text-sm ${full ? "sm:col-span-2" : ""}`}>
      <span className="font-medium">{label}</span>
      <input name={name} type={type} required className="rounded-md border border-input bg-background px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-brand-red" />
    </label>
  );
}