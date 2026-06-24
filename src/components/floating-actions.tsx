import { MessageCircle } from "lucide-react";
import { waLink } from "@/lib/contact";

export function FloatingActions() {
  return (
    <div className="fixed bottom-24 right-5 z-50 flex flex-col gap-3">
      <a
        href={waLink("Hi! I'm interested in a vehicle from your inventory.")}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-elegant transition-transform hover:scale-110 animate-pulse-ring"
      >
        <MessageCircle className="h-6 w-6" />
      </a>
    </div>
  );
}