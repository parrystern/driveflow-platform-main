import { createFileRoute } from "@tanstack/react-router";
import { MapPin, Phone, Mail, MessageCircle, MessageSquare, Clock } from "lucide-react";
import { CONTACT, mailLink, waLink } from "@/lib/contact";
import { openLiveChat } from "@/components/live-chat";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Us — AutoNation Dealership" },
      { name: "description", content: "Visit our showroom in Mobile, AL. Call, email, or chat with our team." },
    ],
  }),
  component: Contact,
});

function Contact() {
  return (
    <>
      <section className="border-b border-border bg-brand-navy text-primary-foreground">
        <div className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
          <h1 className="font-display text-4xl font-bold lg:text-5xl">Get in touch.</h1>
          <p className="mt-3 text-primary-foreground/75">We're here 7 days a week.</p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-16 lg:grid-cols-2 lg:px-8">
        <div className="space-y-6">
          <InfoCard Icon={MapPin} title="Showroom" lines={[CONTACT.address]} cta={{ href: CONTACT.mapDirections, label: "Get Directions", external: true }} />
          <InfoCard Icon={MessageSquare} title="Live Chat" lines={["Chat with our team in real time"]} cta={{ href: "#live-chat", label: "Start Live Chat", onClick: openLiveChat }} />
          <InfoCard Icon={Phone} title="Support" lines={[CONTACT.supportPhoneDisplay]} cta={{ href: `tel:${CONTACT.supportPhone}`, label: "Call Support" }} />
          <InfoCard Icon={MessageCircle} title="WhatsApp" lines={["Quick replies, 7 days a week"]} cta={{ href: waLink("Hi! I'd like more info."), label: "Chat on WhatsApp", external: true }} />
          <InfoCard Icon={Mail} title="Email" lines={[CONTACT.email]} cta={{ href: mailLink("General Inquiry"), label: "Send Email" }} />
          <InfoCard Icon={Clock} title="Hours" lines={["Mon–Fri: 9 AM – 8 PM", "Saturday: 9 AM – 7 PM", "Sunday: 11 AM – 5 PM"]} />
        </div>

        <div className="space-y-6">
          <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-card">
            <iframe
              title="Map to dealership"
              src={CONTACT.mapEmbed}
              className="aspect-square w-full lg:aspect-[4/5]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              const f = new FormData(e.currentTarget);
              const body = Object.fromEntries(f.entries());
              window.location.href = mailLink(
                String(body.subject || "Inquiry from website"),
                `Name: ${body.name}\nPhone: ${body.phone}\nEmail: ${body.email}\n\n${body.message}`
              );
            }}
            className="rounded-2xl border border-border bg-card p-8 shadow-card"
          >
            <h2 className="font-display text-2xl font-bold">Send us a message</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <Field name="name" label="Name" />
              <Field name="phone" label="Phone" type="tel" />
              <Field name="email" label="Email" type="email" full />
              <Field name="subject" label="Subject" full />
              <label className="flex flex-col gap-1.5 text-sm sm:col-span-2">
                <span className="font-medium">Message</span>
                <textarea name="message" rows={5} required className="rounded-md border border-input bg-background px-3 py-2.5 focus:outline-none focus:ring-2 focus:ring-brand-red" />
              </label>
              <button className="sm:col-span-2 rounded-md bg-gradient-accent px-4 py-3 font-semibold text-accent-foreground shadow-elegant transition-transform hover:scale-[1.02]">
                Send Message
              </button>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}

function InfoCard({ Icon, title, lines, cta }: { Icon: React.ComponentType<{ className?: string }>; title: string; lines: string[]; cta?: { href: string; label: string; external?: boolean; onClick?: () => void } }) {
  return (
    <div className="flex gap-4 rounded-xl border border-border bg-card p-6 shadow-card">
      <div className="grid h-11 w-11 shrink-0 place-items-center rounded-md bg-gradient-accent text-accent-foreground">
        <Icon className="h-5 w-5" />
      </div>
      <div className="flex-1">
        <h3 className="font-display text-lg font-bold">{title}</h3>
        {lines.map((l) => <p key={l} className="text-sm text-muted-foreground">{l}</p>)}
        {cta && (
          <a
            href={cta.href}
            onClick={cta.onClick ? (e) => { e.preventDefault(); cta.onClick!(); } : undefined}
            target={cta.external ? "_blank" : undefined}
            rel={cta.external ? "noopener noreferrer" : undefined}
            className="mt-2 inline-block text-sm font-semibold text-brand-red"
          >
            {cta.label} →
          </a>
        )}
      </div>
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