import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Laptop, Cpu, Database, FolderHeart, HardDrive, HelpCircle, RefreshCw } from "lucide-react";

interface NodeSummary {
  id: string;
  emoji: string;
  title: string;
  tagline: string;
  recap: string;
  role: string;
}

export default function DataFlowRecap() {
  const [selectedNodeId, setSelectedNodeId] = useState<string>("client");

  const nodes: NodeSummary[] = [
    {
      id: "client",
      emoji: "💻",
      title: "The Client (Browser)",
      tagline: "Visual interface & User interaction",
      recap: "Where state is rendered. When a user clicks a button, Client State prepares raw events and coordinates with API request channels.",
      role: "Client Stage"
    },
    {
      id: "api",
      emoji: "🔑",
      title: "REST API & CRUD",
      tagline: "The front desk waiter protocol",
      recap: "Structures communications with standard verbs (GET, POST, PUT, DELETE) representing the corresponding CRUD operations.",
      role: "Gateway protocol"
    },
    {
      id: "server",
      emoji: "⚙️",
      title: "The Application Server",
      tagline: "The brain running business logic",
      recap: "Processes client inputs, runs secure checks, and selects which databases to consult to fulfill queries or update records.",
      role: "Compute logic"
    },
    {
      id: "sql",
      emoji: "📊",
      title: "Relational (SQL DB)",
      tagline: "Linked spreadsheets with JOINS",
      recap: "Handles clean, rigid tables with strict IDs. Extremely safe for transaction logs, finance records, and relational indices.",
      role: "Structured storage"
    },
    {
      id: "nosql",
      emoji: "📁",
      title: "Non-Relational (NoSQL DB)",
      tagline: "Flexible document catalogs",
      recap: "Handles schema-less JSON files. Allows you to add unique fields per record without schema migrations, perfect for dynamic user metadata.",
      role: "Flexible storage"
    },
    {
      id: "bucket",
      emoji: "🪣",
      title: "Storage Buckets",
      tagline: "Bulk object filing units",
      recap: "Keeps heavy raw files (images, audio, videos) completely outside databases, generating unique public CDN links to optimize download performance.",
      role: "Object storage"
    }
  ];

  const activeNode = nodes.find((n) => n.id === selectedNodeId) || nodes[0];

  return (
    <section id="recap" className="py-20 px-4 md:px-8 bg-slate-950 border-t border-slate-900 relative">
      <div className="absolute top-0 right-1/4 w-[400px] h-[400px] bg-cyan-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-5xl mx-auto">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-xs text-cyan-400 font-semibold uppercase tracking-wider">
            Step #8
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white font-display mt-2 mb-4">
            The Complete Blueprint Map
          </h2>
          <p className="text-slate-400 text-sm md:text-base">
            Every backend term you learned fits together into a single, cohesive puzzle. Tap on any segment in the flowchart below to see how they coordinate.
          </p>
        </div>

        {/* Master System map layout with relative positioning */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-12">
          
          {/* Interactive Flow Diagram */}
          <div className="lg:col-span-8 bg-slate-900/30 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between min-h-[380px] relative">
            <div className="absolute top-3 right-4 font-mono text-[9px] text-slate-500 tracking-wider">
              INTERACTIVE SCHEMATIC LAYER
            </div>

            {/* Structured pipeline nodes */}
            <div className="flex flex-col gap-6 md:gap-12 relative py-4">
              
              {/* Row 1: Frontend to API */}
              <div className="grid grid-cols-3 gap-4">
                
                {/* Node: Client */}
                <button
                  onClick={() => setSelectedNodeId("client")}
                  className={`p-4 rounded-xl border text-center transition-all cursor-pointer ${
                    selectedNodeId === "client" ? "border-cyan-500 bg-slate-950 text-white" : "border-slate-800 bg-slate-950/40 text-slate-400"
                  }`}
                >
                  <span className="text-2xl mb-1 block">💻</span>
                  <div className="font-display font-bold text-xs text-slate-200">Client UI</div>
                  <span className="text-[9px] font-mono text-slate-500">React Client State</span>
                </button>

                {/* Arrow indicator */}
                <div className="flex items-center justify-center text-slate-700">
                  <div className="h-[2px] bg-slate-800 flex-1 relative">
                    <span className="absolute right-0 top-1/2 -translate-y-1/2 text-slate-600 font-mono text-[9px] pr-1">❯</span>
                  </div>
                </div>

                {/* Node: API */}
                <button
                  onClick={() => setSelectedNodeId("api")}
                  className={`p-4 rounded-xl border text-center transition-all cursor-pointer ${
                    selectedNodeId === "api" ? "border-cyan-500 bg-slate-950 text-white" : "border-slate-800 bg-slate-950/40 text-slate-400"
                  }`}
                >
                  <span className="text-2xl mb-1 block">🔑</span>
                  <div className="font-display font-bold text-xs text-slate-200">REST API</div>
                  <span className="text-[9px] font-mono text-slate-500">GET/POST/CRUD</span>
                </button>

              </div>

              {/* Vertical link down from API to Server */}
              <div className="grid grid-cols-3 gap-4">
                <div />
                <div />
                <div className="flex justify-center -my-6">
                  <div className="w-[2px] h-12 bg-slate-800 relative">
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 text-slate-600 font-mono text-[9px]">▼</span>
                  </div>
                </div>
              </div>

              {/* Row 2: Server to Storage Paradigms */}
              <div className="grid grid-cols-3 gap-4">
                <div />
                <div />

                {/* Node: Server */}
                <button
                  onClick={() => setSelectedNodeId("server")}
                  className={`p-4 rounded-xl border text-center transition-all cursor-pointer ${
                    selectedNodeId === "server" ? "border-cyan-500 bg-slate-950 text-white" : "border-slate-800 bg-slate-950/40 text-slate-400"
                  }`}
                >
                  <span className="text-2xl mb-1 block">⚙️</span>
                  <div className="font-display font-bold text-xs text-slate-200">App Server</div>
                  <span className="text-[9px] font-mono text-slate-500">Business Logics</span>
                </button>
              </div>

              {/* Horizontal links from Server outwards to DBs */}
              <div className="grid grid-cols-3 gap-4">
                <div className="flex items-center justify-end">
                  <div className="h-[2px] bg-slate-800 flex-1 relative max-w-[80px]">
                    <span className="absolute left-0 top-1/2 -translate-y-1/2 text-slate-600 font-mono text-[9px]">◀</span>
                  </div>
                </div>
                <div className="flex items-center justify-center">
                  <div className="h-[2px] bg-slate-800 flex-1 relative max-w-[120px]">
                    <span className="absolute left-0 top-1/2 -translate-y-1/2 text-slate-600 font-mono text-[9px]">◀</span>
                  </div>
                </div>
                <div className="flex justify-center -my-6">
                  <div className="w-[2px] h-12 bg-slate-800 relative">
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 text-slate-600 font-mono text-[9px]">▼</span>
                  </div>
                </div>
              </div>

              {/* Row 3: Databases & Storage Buckets */}
              <div className="grid grid-cols-3 gap-4">
                
                {/* Node: Relational */}
                <button
                  onClick={() => setSelectedNodeId("sql")}
                  className={`p-4 rounded-xl border text-center transition-all cursor-pointer ${
                    selectedNodeId === "sql" ? "border-cyan-500 bg-slate-950 text-white" : "border-slate-800 bg-slate-950/40 text-slate-400"
                  }`}
                >
                  <span className="text-2xl mb-1 block">📊</span>
                  <div className="font-display font-bold text-xs text-slate-200">SQL DB</div>
                  <span className="text-[9px] font-mono text-slate-500">Tabular Tables</span>
                </button>

                {/* Node: NoSQL */}
                <button
                  onClick={() => setSelectedNodeId("nosql")}
                  className={`p-4 rounded-xl border text-center transition-all cursor-pointer ${
                    selectedNodeId === "nosql" ? "border-cyan-500 bg-slate-950 text-white" : "border-slate-800 bg-slate-950/40 text-slate-400"
                  }`}
                >
                  <span className="text-2xl mb-1 block">📁</span>
                  <div className="font-display font-bold text-xs text-slate-200">NoSQL DB</div>
                  <span className="text-[9px] font-mono text-slate-500">JSON Documents</span>
                </button>

                {/* Node: Storage Bucket */}
                <button
                  onClick={() => setSelectedNodeId("bucket")}
                  className={`p-4 rounded-xl border text-center transition-all cursor-pointer ${
                    selectedNodeId === "bucket" ? "border-cyan-500 bg-slate-950 text-white" : "border-slate-800 bg-slate-950/40 text-slate-400"
                  }`}
                >
                  <span className="text-2xl mb-1 block">🪣</span>
                  <div className="font-display font-bold text-xs text-slate-200">Storage Bucket</div>
                  <span className="text-[9px] font-mono text-slate-500">Raw Objects</span>
                </button>

              </div>

            </div>
          </div>

          {/* Details & Recap sidebar panel */}
          <div className="lg:col-span-4 bg-slate-900/40 border border-slate-800 rounded-2xl p-6 md:p-8 flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedNodeId}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.25 }}
                className="space-y-6"
              >
                <div>
                  <span className="inline-block text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-950 text-cyan-400 border border-cyan-900/40 uppercase">
                    {activeNode.role}
                  </span>
                  <h3 className="text-2xl font-bold text-white font-display mt-3 flex items-center gap-2">
                    <span className="text-2xl">{activeNode.emoji}</span>
                    {activeNode.title}
                  </h3>
                  <p className="text-xs text-slate-400 font-semibold mt-1">
                    {activeNode.tagline}
                  </p>
                </div>

                <p className="text-slate-300 text-xs md:text-sm leading-relaxed">
                  {activeNode.recap}
                </p>

                <div className="p-3 bg-slate-950/80 border border-slate-800 rounded-xl text-[11px] text-slate-400 leading-relaxed">
                  <strong>How to use this map:</strong> Tap other parts of the visual diagram (Client UI, App Server, DBs) on the left to see how they bind together in real-world application cycles.
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="flex gap-1.5 justify-center mt-6">
              {nodes.map((n) => (
                <button
                  key={n.id}
                  onClick={() => setSelectedNodeId(n.id)}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    n.id === selectedNodeId ? "w-6 bg-cyan-500" : "w-1.5 bg-slate-800 hover:bg-slate-700"
                  }`}
                />
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
