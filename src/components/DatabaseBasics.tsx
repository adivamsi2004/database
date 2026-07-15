import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Warehouse, ArrowRight, Database, Search, PlusCircle, CheckCircle, TableProperties } from "lucide-react";

interface DatabaseItem {
  id: string;
  type: "text" | "number" | "image";
  label: string;
  value: string;
  timestamp: string;
}

export default function DatabaseBasics() {
  const [dataItems, setDataItems] = useState<DatabaseItem[]>([
    { id: "1", type: "text", label: "User Name", value: "Alex Rivera", timestamp: "09:12:45" },
    { id: "2", type: "number", label: "Account Balance", value: "$4,850.00", timestamp: "09:14:12" },
    { id: "3", type: "image", label: "Profile Picture", value: "avatar_rivera.png", timestamp: "09:15:01" },
  ]);

  const [inputType, setInputType] = useState<"text" | "number" | "image">("text");
  const [inputLabel, setInputLabel] = useState("");
  const [inputValue, setInputValue] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [isInserting, setIsInserting] = useState(false);

  const handleInsert = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputLabel || !inputValue) return;

    setIsInserting(true);

    // Simulate database write lag
    setTimeout(() => {
      const newItem: DatabaseItem = {
        id: Date.now().toString(),
        type: inputType,
        label: inputLabel,
        value: inputValue,
        timestamp: new Date().toLocaleTimeString(),
      };

      setDataItems((prev) => [newItem, ...prev]);
      setInputLabel("");
      setInputValue("");
      setIsInserting(false);
    }, 800);
  };

  const filteredItems = dataItems.filter(
    (item) =>
      item.label.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.value.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <section id="basics" className="py-20 px-4 md:px-8 bg-slate-900 border-t border-slate-800">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
          
          {/* Concept Explanation (2 cols) */}
          <div className="lg:col-span-2">
            <div className="sticky top-28 space-y-6">
              <span className="font-mono text-xs text-cyan-400 font-semibold uppercase tracking-wider">
                Concept #1
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-white font-display">
                Database Basics
              </h2>
              
              <p className="text-slate-400 leading-relaxed text-sm md:text-base">
                At its heart, a <strong>database</strong> is simply an organized collection of data stored and accessed electronically. Instead of messy unorganized files, it arranges information in rigid structures so it can be located in milliseconds.
              </p>

              {/* Analogy Box */}
              <div className="p-5 rounded-xl bg-slate-950 border border-slate-800 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-3 text-cyan-500/20">
                  <Warehouse className="h-12 w-12" />
                </div>
                <h4 className="text-sm font-semibold text-cyan-400 font-display uppercase tracking-wider mb-2 flex items-center gap-2">
                  <Warehouse className="h-4 w-4" />
                  Real-Life Analogy
                </h4>
                <p className="text-slate-300 text-sm leading-relaxed">
                  Think of a database as a **highly efficient warehouse inventory catalog**. Instead of wandering through aisles guessing where items are, you check the central card catalog. It tells you the exact shelf (column), drawer (row), and item ID, letting you retrieve it instantly.
                </p>
              </div>

              {/* Small schematic of flow */}
              <div className="pt-4">
                <h4 className="text-xs font-mono text-slate-500 uppercase tracking-widest mb-3">
                  The Core Database Pipeline
                </h4>
                <div className="flex items-center gap-3 bg-slate-950/40 p-3 rounded-lg border border-slate-800/40">
                  <div className="text-center flex-1">
                    <span className="block text-xs text-slate-300 font-semibold">1. Data In</span>
                    <span className="text-[10px] text-slate-500">Inputs & Formats</span>
                  </div>
                  <ArrowRight className="h-3 w-3 text-cyan-500" />
                  <div className="text-center flex-1">
                    <span className="block text-xs text-cyan-400 font-semibold">2. Index Storage</span>
                    <span className="text-[10px] text-slate-500">Structured tables</span>
                  </div>
                  <ArrowRight className="h-3 w-3 text-cyan-500" />
                  <div className="text-center flex-1">
                    <span className="block text-xs text-slate-300 font-semibold">3. Query Out</span>
                    <span className="text-[10px] text-slate-500">Fast searches</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Playground Sandbox (3 cols) */}
          <div className="lg:col-span-3 bg-slate-950 rounded-2xl border border-slate-800/80 p-6 md:p-8 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-cyan-500 to-blue-500" />
            
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-800">
              <div>
                <h3 className="text-lg font-bold text-white font-display flex items-center gap-2">
                  <Database className="h-5 w-5 text-cyan-400" />
                  Interactive Warehouse Catalog Sandbox
                </h3>
                <p className="text-xs text-slate-400">
                  Insert records and query them to see how indexing works.
                </p>
              </div>
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-cyan-950/40 text-cyan-400 border border-cyan-800/50 text-[10px] font-mono self-start md:self-auto">
                <TableProperties className="h-3 w-3" />
                INDEX_ACTIVE: TRUE
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
              {/* Insert Form */}
              <div className="md:col-span-5 bg-slate-900/50 p-4 rounded-xl border border-slate-800/60">
                <h4 className="text-xs font-mono uppercase tracking-wider text-slate-300 mb-4 flex items-center gap-1.5">
                  <PlusCircle className="h-3.5 w-3.5 text-cyan-400" />
                  Insert New Record
                </h4>

                <form onSubmit={handleInsert} className="space-y-4">
                  {/* Data Type Selector */}
                  <div>
                    <label className="block text-[10px] font-mono text-slate-400 uppercase tracking-wider mb-1.5">
                      Data Format
                    </label>
                    <div className="grid grid-cols-3 gap-1 p-1 bg-slate-950 rounded border border-slate-800 text-[11px] font-mono text-center">
                      <button
                        type="button"
                        onClick={() => { setInputType("text"); setInputLabel("Label (e.g. Email)"); setInputValue("user@domain.com"); }}
                        className={`py-1 rounded cursor-pointer transition-all ${
                          inputType === "text" ? "bg-cyan-500 text-slate-950 font-bold" : "text-slate-400 hover:text-white"
                        }`}
                      >
                        TEXT
                      </button>
                      <button
                        type="button"
                        onClick={() => { setInputType("number"); setInputLabel("Quantity (e.g. Price)"); setInputValue("29.99"); }}
                        className={`py-1 rounded cursor-pointer transition-all ${
                          inputType === "number" ? "bg-cyan-500 text-slate-950 font-bold" : "text-slate-400 hover:text-white"
                        }`}
                      >
                        NUM
                      </button>
                      <button
                        type="button"
                        onClick={() => { setInputType("image"); setInputLabel("Graphic File"); setInputValue("product_thumb.jpg"); }}
                        className={`py-1 rounded cursor-pointer transition-all ${
                          inputType === "image" ? "bg-cyan-500 text-slate-950 font-bold" : "text-slate-400 hover:text-white"
                        }`}
                      >
                        BLOB
                      </button>
                    </div>
                  </div>

                  {/* Label Input */}
                  <div>
                    <label className="block text-[10px] font-mono text-slate-400 uppercase tracking-wider mb-1">
                      Column / Field Name
                    </label>
                    <input
                      type="text"
                      placeholder={inputLabel || "e.g., Shipping Address"}
                      value={inputLabel}
                      onChange={(e) => setInputLabel(e.target.value)}
                      className="w-full text-xs bg-slate-950 border border-slate-800 rounded px-2.5 py-2 text-white placeholder-slate-600 focus:outline-none focus:border-cyan-500"
                    />
                  </div>

                  {/* Value Input */}
                  <div>
                    <label className="block text-[10px] font-mono text-slate-400 uppercase tracking-wider mb-1">
                      Data Value
                    </label>
                    <input
                      type="text"
                      placeholder={inputValue || "e.g., 100 Main St"}
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      className="w-full text-xs bg-slate-950 border border-slate-800 rounded px-2.5 py-2 text-white placeholder-slate-600 focus:outline-none focus:border-cyan-500"
                    />
                  </div>

                  {/* Submit button with insertion flow */}
                  <button
                    type="submit"
                    disabled={isInserting || !inputLabel || !inputValue}
                    className="w-full py-2 px-3 bg-cyan-500 disabled:bg-slate-800 disabled:text-slate-500 text-slate-950 font-semibold rounded text-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer hover:bg-cyan-400"
                  >
                    {isInserting ? (
                      <>
                        <span className="w-3 h-3 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                        Writing to Disk...
                      </>
                    ) : (
                      <>
                        <PlusCircle className="h-3.5 w-3.5" />
                        Execute INSERT
                      </>
                    )}
                  </button>
                </form>
              </div>

              {/* Database Warehouse Table View */}
              <div className="md:col-span-7 space-y-4">
                {/* Search Bar / Query */}
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-500">
                    <Search className="h-3.5 w-3.5" />
                  </span>
                  <input
                    type="text"
                    placeholder="Run query: SELECT * WHERE value matches..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full text-xs bg-slate-900 border border-slate-800 rounded-lg pl-9 pr-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 font-mono"
                  />
                </div>

                {/* Database Table visualization */}
                <div className="border border-slate-800/80 rounded-xl bg-slate-900/25 overflow-hidden">
                  <div className="grid grid-cols-12 bg-slate-900/80 border-b border-slate-800 text-[9px] font-mono text-slate-400 py-2.5 px-3 uppercase tracking-wider">
                    <span className="col-span-1">ID</span>
                    <span className="col-span-3">FIELD_NAME</span>
                    <span className="col-span-2">TYPE</span>
                    <span className="col-span-4">VALUE</span>
                    <span className="col-span-2 text-right">TIME</span>
                  </div>

                  <div className="divide-y divide-slate-800/60 max-h-[190px] overflow-y-auto">
                    <AnimatePresence initial={false}>
                      {filteredItems.length === 0 ? (
                        <div className="p-8 text-center text-xs text-slate-500">
                          No indexed entries found matching query.
                        </div>
                      ) : (
                        filteredItems.map((item) => (
                          <motion.div
                            key={item.id}
                            initial={{ opacity: 0, x: -10, backgroundColor: "rgba(6, 182, 212, 0.15)" }}
                            animate={{ opacity: 1, x: 0, backgroundColor: "transparent" }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            transition={{ duration: 0.4 }}
                            className="grid grid-cols-12 py-2.5 px-3 text-xs items-center"
                          >
                            <span className="col-span-1 font-mono text-cyan-500 font-semibold">
                              #{item.id.slice(-2)}
                            </span>
                            <span className="col-span-3 font-medium text-slate-200 truncate">
                              {item.label}
                            </span>
                            <span className="col-span-2">
                              <span className={`inline-block text-[9px] font-mono font-bold px-1.5 py-0.5 rounded uppercase ${
                                item.type === "text"
                                  ? "bg-blue-950 text-blue-400 border border-blue-900/50"
                                  : item.type === "number"
                                  ? "bg-amber-950 text-amber-400 border border-amber-900/50"
                                  : "bg-purple-950 text-purple-400 border border-purple-900/50"
                              }`}>
                                {item.type}
                              </span>
                            </span>
                            <span className="col-span-4 font-mono text-slate-300 truncate">
                              {item.value}
                            </span>
                            <span className="col-span-2 text-right font-mono text-[10px] text-slate-500">
                              {item.timestamp}
                            </span>
                          </motion.div>
                        ))
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                {/* Explanation tag */}
                <div className="p-3 bg-slate-900/30 rounded-lg border border-slate-800/40 text-[11px] text-slate-400 leading-relaxed flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    <strong>Observation:</strong> Notice how inserting a value structures it with a <strong>Unique ID</strong> and <strong>Type</strong>. This allows the database to instantly filter items using the query field above without having to search the entire computer.
                  </span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
