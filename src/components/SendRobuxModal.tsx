import { useState, useMemo } from "react";
import { X, Search } from "lucide-react";
import { RobuxIcon } from "./RobuxIcon";
import { toast } from "sonner";

type Friend = {
  id: string;
  username: string;
  avatar?: string;
  color: string;
};

const FRIENDS: Friend[] = [
  { id: "1", username: "blond", color: "oklch(0.6 0.15 60)" },
  { id: "2", username: "WillToTheDrizzl", color: "oklch(0.5 0.15 280)" },
  { id: "3", username: "jack", color: "oklch(0.55 0.18 25)" },
  { id: "4", username: "ytnoah0104", color: "oklch(0.55 0.15 200)" },
  { id: "5", username: "nathan", color: "oklch(0.45 0.05 260)" },
];

export function SendRobuxModal({
  open,
  onClose,
  balance,
  onSend,
}: {
  open: boolean;
  onClose: () => void;
  balance: bigint;
  onSend: (username: string, amount: number) => void;
}) {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<Friend | null>(null);
  const [amount, setAmount] = useState("");

  const trimmed = query.trim();
  
  const colorFor = (name: string) => {
    let h = 0;
    for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) % 360;
    return `oklch(0.55 0.15 ${h})`;
  };

  if (!open) return null;

  const handleSend = () => {
    const n = parseInt(amount, 10);
    if (!selected) return toast.error("Pick a recipient");
    if (!n || n <= 0) return toast.error("Enter a valid amount");
    if (BigInt(n) > balance) return toast.error("Insufficient balance");
    onSend(selected.username, n);
    toast.success(`Sent Robux to ${selected.username} (${n})`);
    setSelected(null);
    setAmount("");
    setQuery("");
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm px-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[440px] rounded-[24px] bg-[#121212] border border-white/5 shadow-2xl overflow-hidden font-['Montserrat']"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5">
          <div className="flex items-center gap-3">
            <RobuxIcon className="h-6 w-6" />
            <h2 className="text-xl font-bold text-white">Send Robux</h2>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-white">
              <RobuxIcon className="h-5 w-5" />
              <span className="text-lg font-bold">{balance.toString()}</span>
            </div>
            <button
              onClick={onClose}
              className="text-white/40 hover:text-white transition-colors"
              aria-label="Close"
            >
              <X className="h-6 w-6" />
            </button>
          </div>
        </div>

        <div className="px-6 pb-8 space-y-6">
          {selected ? (
            <div className="flex items-center justify-between rounded-2xl bg-white/5 px-4 py-3 border border-white/5">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-full flex items-center justify-center text-lg font-bold text-white" style={{ backgroundColor: selected.color }}>
                  {selected.username[0].toUpperCase()}
                </div>
                <div>
                  <div className="text-base font-bold text-white">{selected.username}</div>
                  <div className="text-xs text-white/40 font-semibold uppercase tracking-wider">Recipient</div>
                </div>
              </div>
              <button
                onClick={() => setSelected(null)}
                className="text-sm font-bold text-white/40 hover:text-white transition-colors"
              >
                Change
              </button>
            </div>
          ) : (
            <div className="relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-white/20 group-focus-within:text-white/40 transition-colors" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by username"
                className="w-full rounded-2xl bg-white/5 border border-white/5 pl-12 pr-4 py-4 text-base text-white placeholder:text-white/20 focus:outline-none focus:border-white/20 focus:bg-white/[0.08] transition-all"
              />
            </div>
          )}

          {!selected && trimmed.length > 0 && (
            <div className="animate-in fade-in slide-in-from-top-2 duration-300">
              <h3 className="text-xs font-bold text-white/40 uppercase tracking-widest mb-3 ml-1">Search result</h3>
              <button
                onClick={() =>
                  setSelected({ id: `custom-${trimmed}`, username: trimmed, color: colorFor(trimmed) })
                }
                className="w-full flex items-center gap-4 rounded-2xl px-3 py-3 bg-white/5 hover:bg-white/[0.08] border border-white/5 transition-all text-left"
              >
                <div className="h-10 w-10 rounded-full shrink-0 flex items-center justify-center text-base font-bold text-white" style={{ backgroundColor: colorFor(trimmed) }}>
                  {trimmed[0].toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-base font-bold text-white truncate">{trimmed}</div>
                  <div className="text-xs text-white/40 font-medium">Send to this user</div>
                </div>
              </button>
            </div>
          )}

          {selected && (
            <div className="space-y-4 animate-in fade-in slide-in-from-top-2 duration-300">
              <label className="block text-xs font-bold text-white/40 uppercase tracking-widest ml-1">Amount</label>
              <div className="relative group">
                <RobuxIcon className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-white/20 group-focus-within:text-white/40 transition-colors" />
                <input
                  type="number"
                  min="1"
                  autoFocus
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="0"
                  className="w-full rounded-2xl bg-white/5 border border-white/5 pl-12 pr-4 py-4 text-xl font-bold text-white placeholder:text-white/20 focus:outline-none focus:border-white/20 focus:bg-white/[0.08] transition-all"
                />
              </div>
              <div className="grid grid-cols-4 gap-2">
                {[5, 10, 25, 100].map((v, i) => (
                  <button
                    key={i}
                    onClick={() => setAmount(String(v))}
                    className="rounded-xl bg-white/5 hover:bg-white/10 text-sm font-bold py-3 text-white transition-all border border-white/5"
                  >
                    {v}
                  </button>
                ))}
              </div>
              <button
                onClick={handleSend}
                className="w-full rounded-2xl bg-[#3B71FE] hover:bg-[#4B7DFF] text-white font-bold py-4 text-base transition-all shadow-lg mt-4 shadow-[#3B71FE]/20"
              >
                Send Robux
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}