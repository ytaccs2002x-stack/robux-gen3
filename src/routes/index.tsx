import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import {
  Home, User, MessageSquare, Users, Package, ArrowLeftRight,
  UsersRound, BookOpen, Store, Gift, Search, Bell, Settings, Send, ChevronRight,
  Gamepad2, PiggyBank,
} from "lucide-react";
import { RobuxIcon, PlusIcon } from "@/components/RobuxIcon";
import { SendRobuxModal } from "@/components/SendRobuxModal";
import { Toaster } from "@/components/ui/sonner";

export const Route = createFileRoute("/")({
  component: Index,
});

const NAV = [
  { icon: Home, label: "Home" },
  { icon: User, label: "Profile" },
  { icon: PlusIcon, label: "Plus", highlight: true },
  { icon: MessageSquare, label: "Messages", badge: 16 },
  { icon: Users, label: "Friends", badge: 30 },
  { icon: User, label: "Avatar" },
  { icon: Package, label: "Inventory" },
  { icon: ArrowLeftRight, label: "Trade" },
  { icon: UsersRound, label: "Communities" },
  { icon: BookOpen, label: "Blog" },
  { icon: Store, label: "Official Store" },
  { icon: Gift, label: "Buy Gift Cards" },
];

const PLANS = [
  {
    name: "R Plus",
    price: "£4.99",
    perks: [
      { icon: Package, text: "10% off in-game items, avatars and more" },
      { icon: Gamepad2, text: "Free private servers" },
      { icon: RobuxIcon, text: "Send Robux for free" },
    ],
    cta: "£4.99/month",
    primary: true,
  },
  {
    name: "Plus 500",
    price: "£8.99",
    old: "£9.98",
    perks: [
      { icon: PlusIcon, text: "All exclusive perks and discounts in Plus" },
      { icon: RobuxIcon, text: "500 Robux every month" },
      { icon: PiggyBank, text: "£9.98 value" },
    ],
    cta: "£8.99/month",
  },
  {
    name: "Plus 1000",
    price: "£12.99",
    old: "£14.98",
    perks: [
      { icon: PlusIcon, text: "All exclusive perks and discounts in Plus" },
      { icon: RobuxIcon, text: "1,000 Robux every month" },
      { icon: PiggyBank, text: "£14.98 value" },
    ],
    cta: "£12.99/month",
  },
];

function Index() {
  const [balance, setBalance] = useState<bigint>(2000000n);
  const [sendOpen, setSendOpen] = useState(false);

  return (
    <div className="min-h-screen text-foreground">
      {/* Top nav */}
      <header className="sticky top-0 z-40 flex items-center gap-8 px-6 h-14 bg-transparent">
        <a href="/" className="flex items-center gap-1.5 font-black text-2xl tracking-tight">
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-foreground text-background">R</span>
          <span>BLOX</span>
        </a>
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-foreground/90">
          {["Charts", "Marketplace", "Create", "Robux"].map((l) => (
            <button key={l} className="hover:text-foreground transition-colors">{l}</button>
          ))}
        </nav>
        <div className="flex-1 max-w-md mx-auto relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            placeholder="Search"
            className="w-full rounded-full bg-secondary border border-border pl-9 pr-4 py-1.5 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2">
            <span className="text-sm font-medium">Tivzys</span>
          </div>
          <button className="relative">
            <Bell className="h-5 w-5 text-muted-foreground hover:text-foreground transition-colors" />
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center">36</span>
          </button>
          <div className="flex items-center gap-1 text-sm font-medium">
            <RobuxIcon className="h-4 w-4" /> {balance.toLocaleString()}
          </div>
          <button><Settings className="h-5 w-5 text-muted-foreground hover:text-foreground" /></button>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="hidden lg:flex flex-col w-60 shrink-0 min-h-[calc(100vh-3.5rem)] p-3 gap-1 bg-transparent">
          <div className="flex items-center gap-2 px-3 py-3">
            <span className="font-semibold">Tivzys</span>
          </div>
          {NAV.map((item) => (
            <button
              key={item.label}
              className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-accent transition-colors text-sm font-medium text-left"
            >
              <item.icon className="h-5 w-5 text-muted-foreground" />
              <span className="flex-1">{item.label}</span>
              {item.badge && (
                <span className="text-[10px] bg-secondary rounded-full px-1.5 py-0.5 font-semibold">
                  {item.badge}
                </span>
              )}
            </button>
          ))}
          <div className="mt-auto rounded-xl bg-card border border-border p-4 text-xs text-muted-foreground">
            <div className="flex h-7 w-7 items-center justify-center rounded-md bg-primary/20 text-primary mb-2">
              <PlusIcon className="h-5 w-5" />
            </div>
            More fun for less Robux. Subscribe to R Plus.
            <button className="block mt-2 underline text-foreground">Subscribe</button>
          </div>
        </aside>

        {/* Main */}
        <main className="flex-1 px-4 md:px-10 py-8 relative">
          {/* Balance + Send */}
          <div className="flex justify-end mb-6">
            <div className="flex items-center gap-2 rounded-full bg-card border border-border pl-4 pr-1.5 py-1.5">
              <RobuxIcon className="h-5 w-5" />
              <span className="font-semibold">{balance.toLocaleString()}</span>
              <button
                onClick={() => setSendOpen(true)}
                className="ml-2 flex items-center gap-1.5 rounded-full bg-secondary hover:bg-accent px-3 py-1 text-sm font-medium transition-colors"
              >
                <Send className="h-3.5 w-3.5" /> Send
              </button>
            </div>
          </div>

          <h1 className="text-center text-3xl md:text-5xl font-black mb-8 leading-[1.1] tracking-tighter">
            Enjoy up to 25%<br />more Robux
          </h1>

          <section className="max-w-5xl mx-auto">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <PlusIcon className="h-6 w-6 text-primary" />
                <h2 className="text-xl font-semibold">New on Roblox</h2>
              </div>
              <button className="text-sm text-muted-foreground hover:text-foreground underline">Learn more</button>
            </div>

            <div className="grid md:grid-cols-3 gap-4 relative">
              {PLANS.map((plan) => (
                <div key={plan.name} className="rounded-xl bg-card border border-border p-5 flex flex-col">
                  <div className="flex items-baseline justify-between mb-4">
                    <h3 className="font-bold">{plan.name}</h3>
                    <div className="flex items-baseline gap-2">
                      {plan.old && <span className="text-xs text-muted-foreground line-through">{plan.old}</span>}
                      <span className="font-semibold">{plan.price}</span>
                    </div>
                  </div>
                  <ul className="space-y-3 text-sm flex-1">
                    {plan.perks.map((p, i) => (
                      <li key={i} className="flex items-center gap-3 text-muted-foreground">
                        <p.icon className="h-4 w-4 shrink-0" />
                        <span>{p.text}</span>
                      </li>
                    ))}
                  </ul>
                  <button
                    className={`mt-5 w-full rounded-lg py-2.5 text-sm font-semibold transition-colors ${
                      plan.primary
                        ? "bg-primary hover:bg-primary/90 text-primary-foreground"
                        : "bg-secondary hover:bg-accent text-foreground"
                    }`}
                  >
                    {plan.cta}
                  </button>
                </div>
              ))}
              <button className="hidden md:flex absolute -right-4 top-1/2 -translate-y-1/2 h-9 w-9 items-center justify-center rounded-full bg-card border border-border hover:bg-accent transition-colors">
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-12">
              <h2 className="text-xl font-semibold mb-4">Bonus item we picked for you</h2>
              <div className="rounded-xl bg-card border border-border p-5 flex items-center gap-5 flex-wrap">
                <img 
                  src="/zombie-mode-icon.png" 
                  alt="Zombieless Mode" 
                  className="h-16 w-16 rounded-lg object-cover shrink-0" 
                />
                <div className="flex-1 min-w-[200px]">
                  <div className="font-semibold">The Apocalypse</div>
                  <div className="text-sm text-muted-foreground">Zombieless Game Mode</div>
                </div>
                <div className="flex items-center gap-2">
                  <RobuxIcon className="h-5 w-5" />
                  <span className="font-bold text-lg">24,000</span>
                  <span className="text-sm text-muted-foreground line-through">22,500</span>
                  <span className="text-xs bg-secondary rounded-full px-2 py-0.5 ml-1">+1500 more</span>
                </div>
                <button className="rounded-lg bg-secondary hover:bg-accent px-6 py-2.5 text-sm font-semibold">
                  £199.99
                </button>
              </div>
            </div>
          </section>

        </main>
      </div>

      <SendRobuxModal
        open={sendOpen}
        onClose={() => setSendOpen(false)}
        balance={balance}
        onSend={(_u, amt) => setBalance((b) => b - BigInt(amt))}
      />
      <Toaster position="top-center" />
    </div>
  );
}
