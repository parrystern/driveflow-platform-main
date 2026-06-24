import { useEffect, useRef, useState } from "react";
import { MessageSquare, Send, X } from "lucide-react";
import { CONTACT, mailLink } from "@/lib/contact";

type Msg = { from: "bot" | "user"; text: string };

const INITIAL: Msg[] = [
  { from: "bot", text: "Hi! Welcome to AutoNation. How can we help you today?" },
];

export function openLiveChat() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("open-live-chat"));
  }
}

export function LiveChat() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>(INITIAL);
  const [text, setText] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onOpen = () => setOpen(true);
    window.addEventListener("open-live-chat", onOpen);
    return () => window.removeEventListener("open-live-chat", onOpen);
  }, []);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, open]);

  function send(e: React.FormEvent) {
    e.preventDefault();
    const t = text.trim();
    if (!t) return;
    setMessages((m) => [...m, { from: "user", text: t }]);
    setText("");
    setTimeout(() => {
      setMessages((m) => [
        ...m,
        {
          from: "bot",
          text: "Thanks! A team member will reply shortly. For an instant response, tap Send to Team to email us, or use WhatsApp.",
        },
      ]);
    }, 600);
  }

  function sendToTeam() {
    const transcript = messages
      .concat(text.trim() ? [{ from: "user", text }] : [])
      .map((m) => `${m.from === "user" ? "Customer" : "AutoNation"}: ${m.text}`)
      .join("\n");
    const body = `Name: ${name || "(not provided)"}\nEmail: ${email || "(not provided)"}\n\nChat transcript:\n${transcript}`;
    window.location.href = mailLink("Live Chat Inquiry", body);
  }

  return (
    <>
      {open && (
        <div className="fixed bottom-24 right-5 z-50 flex h-[32rem] w-[22rem] max-w-[calc(100vw-2.5rem)] flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-2xl">
          <div className="flex items-center justify-between bg-brand-navy px-4 py-3 text-primary-foreground">
            <div className="flex items-center gap-2">
              <div className="grid h-8 w-8 place-items-center rounded-full bg-gradient-accent text-accent-foreground">
                <MessageSquare className="h-4 w-4" />
              </div>
              <div>
                <p className="text-sm font-semibold">AutoNation Live Chat</p>
                <p className="text-xs text-primary-foreground/70">Typically replies in minutes</p>
              </div>
            </div>
            <button onClick={() => setOpen(false)} aria-label="Close chat" className="rounded p-1 hover:bg-white/10">
              <X className="h-4 w-4" />
            </button>
          </div>

          <div ref={scrollRef} className="flex-1 space-y-2 overflow-y-auto bg-background px-3 py-3">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.from === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[80%] rounded-2xl px-3 py-2 text-sm ${
                    m.from === "user"
                      ? "bg-gradient-accent text-accent-foreground"
                      : "bg-muted text-foreground"
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-2 border-t border-border bg-card px-3 pt-2">
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="rounded-md border border-input bg-background px-2 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-brand-red"
            />
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email"
              type="email"
              className="rounded-md border border-input bg-background px-2 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-brand-red"
            />
          </div>

          <form onSubmit={send} className="flex items-center gap-2 border-t border-border bg-card p-2">
            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Type your message…"
              className="flex-1 rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-red"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="grid h-9 w-9 place-items-center rounded-md bg-gradient-accent text-accent-foreground"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
          <button
            onClick={sendToTeam}
            className="border-t border-border bg-muted px-3 py-2 text-xs font-semibold text-foreground hover:bg-muted/70"
          >
            Send transcript to our team via email →
          </button>
        </div>
      )}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Open live chat"
        className="fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-gradient-accent text-accent-foreground shadow-elegant transition-transform hover:scale-110"
      >
        {open ? <X className="h-6 w-6" /> : <MessageSquare className="h-6 w-6" />}
      </button>
      {/* keep ref for completeness */}
      <span className="sr-only">{CONTACT.email}</span>
    </>
  );
}