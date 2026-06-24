import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";
import { CONTACT } from "@/lib/contact";
import logoAsset from "@/assets/autonation-logo.png.asset.json";


export function SiteFooter() {
  return (
    <footer className="bg-brand-navy-deep text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 lg:grid-cols-4 lg:px-8">
        <div>
          <div className="flex items-center gap-2">
            <img
              src={logoAsset.url}
              alt="AutoNation"
              className="h-10 w-auto object-contain"
            />
          </div>
          <p className="mt-4 text-sm text-primary-foreground/70">
            Your trusted destination for premium pre-owned and certified vehicles in Mobile, Alabama.
          </p>
        </div>
        <div>
          <h4 className="font-semibold">Explore</h4>
          <ul className="mt-4 space-y-2 text-sm text-primary-foreground/70">
            <li><Link to="/inventory" className="hover:text-primary-foreground">Inventory</Link></li>
            <li><Link to="/financing" className="hover:text-primary-foreground">Financing</Link></li>
            <li><Link to="/trade-in" className="hover:text-primary-foreground">Trade-In</Link></li>
            <li><Link to="/contact" className="hover:text-primary-foreground">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold">Visit Us</h4>
          <ul className="mt-4 space-y-3 text-sm text-primary-foreground/70">
            <li className="flex gap-2"><MapPin className="h-4 w-4 mt-0.5 shrink-0 text-brand-red" /> {CONTACT.address}</li>
            <li className="flex gap-2"><Phone className="h-4 w-4 mt-0.5 shrink-0 text-brand-red" /><a href={`tel:${CONTACT.supportPhone}`}>Support: {CONTACT.supportPhoneDisplay}</a></li>
            <li className="flex gap-2"><Mail className="h-4 w-4 mt-0.5 shrink-0 text-brand-red" /><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold">Hours</h4>
          <ul className="mt-4 space-y-1 text-sm text-primary-foreground/70">
            <li>Mon – Fri: 9:00 AM – 8:00 PM</li>
            <li>Saturday: 9:00 AM – 7:00 PM</li>
            <li>Sunday: 11:00 AM – 5:00 PM</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-6 text-xs text-primary-foreground/60 lg:flex-row lg:px-8">
          <p>© {new Date().getFullYear()} AutoNation Dealership. All rights reserved.</p>
          <p>Inspired by the AutoNation experience.</p>
        </div>
      </div>
    </footer>
  );
}