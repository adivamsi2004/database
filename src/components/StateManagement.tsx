import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ShoppingCart, RefreshCw, Server, Smartphone, CheckCircle, Laptop, ShieldCheck } from "lucide-react";

interface Book {
  id: string;
  title: string;
  price: number;
  emoji: string;
}

export default function StateManagement() {
  const [clientCart, setClientCart] = useState<Book[]>([]);
  const [serverCart, setServerCart] = useState<Book[]>([]);
  const [deviceLoginState, setDeviceLoginState] = useState<"logged-out" | "logged-in">("logged-out");
  const [isSyncing, setIsSyncing] = useState(false);
  const [logs, setLogs] = useState<string[]>([
    "React state initiated (RAM clear)."
  ]);

  const books: Book[] = [
    { id: "b1", title: "Designing Data-Intensive Apps", price: 39, emoji: "📘" },
    { id: "b2", title: "Clean Code", price: 29, emoji: "📗" },
    { id: "b3", title: "SQL in 10 Minutes", price: 19, emoji: "📕" },
  ];

  const addToCart = (book: Book) => {
    setClientCart((prev) => [...prev, book]);
    setLogs((prev) => [`Added '${book.title}' to local memory.`, ...prev]);
  };

  const simulateRefresh = () => {
    setClientCart([]);
    setLogs((prev) => [
      "🔄 BROWSER REFRESHED: Client RAM memory wiped! Local React state lost.",
      ...prev,
    ]);
  };

  const syncToServer = () => {
    setIsSyncing(true);
    setLogs((prev) => ["Sending state payloads to Server /api/cart...", ...prev]);

    setTimeout(() => {
      setServerCart(clientCart);
      setIsSyncing(false);
      setLogs((prev) => [
        "✅ SERVER SYNC COMPLETE: Cart records permanently saved to Database disk.",
        ...prev,
      ]);
    }, 1000);
  };

  const loadOnSecondDevice = () => {
    if (serverCart.length === 0) {
      setLogs((prev) => [
        "❌ LOGIN FAILED: No cart data exists in server database for your account.",
        ...prev,
      ]);
      return;
    }
    setDeviceLoginState("logged-in");
    setClientCart(serverCart);
    setLogs((prev) => [
      "📱 DEVICE 2 LOGGED IN: Fetched cart records from database. State recovered successfully!",
      ...prev,
    ]);
  };

  const clearServerDB = () => {
    setServerCart([]);
    setClientCart([]);
    setDeviceLoginState("logged-out");
    setLogs((prev) => ["🧹 Server database truncated. All saved state cleared.", ...prev]);
  };

  return (
    <section id="state" className="py-20 px-4 md:px-8 bg-slate-900 border-t border-slate-800">
      <div className="max-w-6xl mx-auto">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-xs text-indigo-400 font-semibold uppercase tracking-wider">
            Concept #5
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white font-display mt-2 mb-4">
            State Management
          </h2>
          <p className="text-slate-400 text-sm md:text-base">
            In backend terminology, <strong>State</strong> is simply "what the application remembers right now." Understanding where that memory lives—your browser or the database—is crucial.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Concept Explanation Box */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="text-xl font-bold text-white font-display">
              Client State vs. Server State
            </h3>

            <div className="space-y-4">
              {/* Client Box */}
              <div className="p-5 rounded-xl bg-slate-950 border border-slate-800 relative">
                <div className="absolute top-3 right-4 text-[9px] font-mono text-cyan-400 px-1 rounded bg-cyan-950/40 border border-cyan-900/40 uppercase">
                  Client Memory
                </div>
                <h4 className="text-sm font-semibold text-white font-display flex items-center gap-2">
                  <Laptop className="h-4.5 w-4.5 text-cyan-400" />
                  Client State (RAM / React state)
                </h4>
                <p className="text-slate-400 text-xs mt-2 leading-relaxed">
                  Lives only in your browser's temporary memory. It's incredibly fast, but if you refresh, close the tab, or check from your phone, <strong>it is instantly wiped clean.</strong>
                </p>
              </div>

              {/* Server Box */}
              <div className="p-5 rounded-xl bg-slate-950 border border-slate-800 relative">
                <div className="absolute top-3 right-4 text-[9px] font-mono text-indigo-400 px-1 rounded bg-indigo-950/40 border border-indigo-900/40 uppercase">
                  Server Storage
                </div>
                <h4 className="text-sm font-semibold text-white font-display flex items-center gap-2">
                  <Server className="h-4.5 w-4.5 text-indigo-400" />
                  Server State (Persistent Database)
                </h4>
                <p className="text-slate-400 text-xs mt-2 leading-relaxed">
                  Lives inside the cloud database. It persists forever. If you close your computer and log in on your smartphone tomorrow, <strong>your shopping cart is still there.</strong>
                </p>
              </div>
            </div>

            {/* Shopping Cart Analogy */}
            <div className="p-4 bg-indigo-950/30 border border-indigo-900/40 rounded-xl">
              <h4 className="text-xs font-semibold text-indigo-400 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                <ShoppingCart className="h-3.5 w-3.5" />
                The Shopping Cart Analogy
              </h4>
              <p className="text-slate-300 text-xs leading-relaxed italic">
                Imagine pushing a shopping cart through a grocery store. If the cart only exists in your mind (Client State), getting distracted or blacking out (Browser Refresh) means you forget what you gathered. If you scan items into an electronic customer profile (Server State), the store's computer remembers your choices even if you switch carts.
              </p>
            </div>
          </div>

          {/* Interactive State Arena */}
          <div className="lg:col-span-7 bg-slate-950 rounded-2xl border border-slate-800/80 p-6 md:p-8 shadow-2xl relative flex flex-col justify-between">
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-indigo-500 to-cyan-500" />

            <div className="space-y-6">
              {/* Store Items Picker */}
              <div>
                <h4 className="text-xs font-mono uppercase tracking-widest text-slate-500 mb-3">
                  STATION A: THE BOOK STORE
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {books.map((book) => (
                    <div
                      key={book.id}
                      className="p-3 bg-slate-900 rounded-xl border border-slate-800/80 flex flex-col justify-between items-start"
                    >
                      <div>
                        <span className="text-xl mb-1 block">{book.emoji}</span>
                        <h5 className="font-semibold text-xs text-white leading-tight">
                          {book.title}
                        </h5>
                        <span className="text-[10px] font-mono text-slate-500">${book.price}</span>
                      </div>
                      <button
                        onClick={() => addToCart(book)}
                        className="w-full mt-3 py-1 bg-slate-950 hover:bg-slate-800 border border-slate-800 text-[10px] text-slate-300 rounded font-semibold cursor-pointer"
                      >
                        Add to Cart
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Virtual Client & Server states visual */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                {/* Visual Laptop Cart Container (Client State) */}
                <div className="border border-slate-800 rounded-xl bg-slate-900/30 p-4 relative">
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-[10px] font-mono text-cyan-400 font-bold flex items-center gap-1">
                      <Laptop className="h-3 w-3" />
                      Client State RAM
                    </span>
                    <span className="text-xs font-bold text-white px-2 py-0.5 rounded-full bg-cyan-950/40 text-cyan-400 border border-cyan-900/50">
                      {clientCart.length} Items
                    </span>
                  </div>

                  {/* Selected Cart items */}
                  <div className="space-y-1.5 h-[100px] overflow-y-auto border border-slate-900/80 p-2 rounded bg-slate-950/40">
                    {clientCart.length === 0 ? (
                      <span className="text-[10px] text-slate-600 block italic py-6 text-center">
                        // RAM memory empty. Select books above.
                      </span>
                    ) : (
                      clientCart.map((item, idx) => (
                        <div key={idx} className="text-[11px] text-slate-300 flex justify-between font-mono bg-slate-900/60 p-1.5 rounded border border-slate-800/40">
                          <span className="truncate">{item.emoji} {item.title}</span>
                          <span className="text-cyan-400">${item.price}</span>
                        </div>
                      ))
                    )}
                  </div>

                  {/* Browser Controls */}
                  <div className="grid grid-cols-2 gap-1.5 mt-3">
                    <button
                      onClick={simulateRefresh}
                      className="py-1.5 bg-rose-950 text-rose-300 hover:bg-rose-900/80 border border-rose-800 rounded text-[10px] font-bold flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <RefreshCw className="h-3 w-3" />
                      Refresh Page
                    </button>
                    <button
                      onClick={syncToServer}
                      disabled={clientCart.length === 0 || isSyncing}
                      className="py-1.5 bg-cyan-500 disabled:bg-slate-800 disabled:text-slate-600 text-slate-950 rounded text-[10px] font-bold flex items-center justify-center gap-1 cursor-pointer"
                    >
                      {isSyncing ? "Syncing..." : "Sync to Server DB"}
                    </button>
                  </div>
                </div>

                {/* Cloud Database Container (Server State) */}
                <div className="border border-slate-800 rounded-xl bg-slate-900/30 p-4 relative">
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-[10px] font-mono text-indigo-400 font-bold flex items-center gap-1">
                      <Server className="h-3 w-3" />
                      Server Database
                    </span>
                    <span className="text-xs font-bold text-white px-2 py-0.5 rounded-full bg-indigo-950/40 text-indigo-400 border border-indigo-900/50">
                      {serverCart.length} Saved
                    </span>
                  </div>

                  {/* Server storage array */}
                  <div className="space-y-1.5 h-[100px] overflow-y-auto border border-slate-900/80 p-2 rounded bg-slate-950/40">
                    {serverCart.length === 0 ? (
                      <span className="text-[10px] text-slate-600 block italic py-6 text-center">
                        // DB blank. Trigger 'Sync' to save records.
                      </span>
                    ) : (
                      serverCart.map((item, idx) => (
                        <div key={idx} className="text-[11px] text-slate-400 flex justify-between font-mono bg-slate-900/60 p-1.5 rounded border border-slate-800/40">
                          <span className="truncate">{item.emoji} {item.title}</span>
                          <span className="text-indigo-400">${item.price}</span>
                        </div>
                      ))
                    )}
                  </div>

                  {/* Sync actions */}
                  <div className="grid grid-cols-2 gap-1.5 mt-3">
                    <button
                      onClick={loadOnSecondDevice}
                      className="py-1.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 rounded text-[10px] font-bold flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <Smartphone className="h-3 w-3" />
                      Login on Phone
                    </button>
                    <button
                      onClick={clearServerDB}
                      className="py-1.5 bg-slate-950 hover:bg-slate-900 text-slate-500 rounded text-[10px] font-bold flex items-center justify-center cursor-pointer"
                    >
                      Clear Cloud DB
                    </button>
                  </div>
                </div>

              </div>
            </div>

            {/* Interactive Terminal Activity Logs */}
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-3.5 mt-4 font-mono text-[11px] text-slate-400">
              <div className="flex justify-between text-[9px] text-slate-500 uppercase tracking-wider pb-1.5 mb-2 border-b border-slate-800/80">
                <span>SYSTEM STATE TRANSITIONS</span>
                <span>STATE_REFL</span>
              </div>
              <div className="h-[75px] overflow-y-auto space-y-1">
                {logs.map((log, idx) => (
                  <div key={idx} className="flex gap-2 items-start">
                    <span className="text-slate-600">❯</span>
                    <span className={idx === 0 ? "text-cyan-300 font-bold" : "text-slate-400"}>
                      {log}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
