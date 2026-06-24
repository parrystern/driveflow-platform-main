import { Link } from "@tanstack/react-router";
import { MessageSquare, Menu, X } from "lucide-react";
import { useState } from "react";
import { openLiveChat } from "@/components/live-chat";
import logoAsset from "@/assets/autonation-logo.png.asset.json";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/inventory", label: "Inventory" },
  { to: "/financing", label: "Financing" },
  { to: "/trade-in", label: "Trade-In" },
  { to: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur-lg">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 lg:px-8">
        <Link to="/" className="flex items-center gap-2">
          <img src={logoAsset.url} alt="AutoNation" className="h-10 w-auto object-contain" />
        </Link>
        <nav className="hidden items-center gap-8 text-sm font-medium lg:flex">
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="text-foreground/70 transition-colors hover:text-foreground"
              activeProps={{ className: "text-foreground" }}
              activeOptions={{ exact: n.to === "/" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          <button
            type="button"
            onClick={() => openLiveChat()}
            className="flex items-center gap-2 rounded-md bg-gradient-accent px-4 py-2 text-sm font-semibold text-accent-foreground shadow-elegant transition-transform hover:scale-[1.02]"
          >
            <MessageSquare className="h-4 w-4" /> Live Chat
          </button>
        </div>
        <button
          onClick={() => setOpen(!open)}
          className="rounded-md p-2 lg:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {open && (
        <div className="border-t border-border bg-background lg:hidden">
          <nav className="flex flex-col p-4">
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className="py-3 text-sm font-medium"
              >
                {n.label}
              </Link>
            ))}
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                openLiveChat();
              }}
              className="mt-2 flex items-center justify-center gap-2 rounded-md bg-gradient-accent px-4 py-3 text-sm font-semibold text-accent-foreground"
            >
              <MessageSquare className="h-4 w-4" /> Live Chat
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
