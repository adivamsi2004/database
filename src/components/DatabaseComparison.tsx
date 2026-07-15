import { useState } from "react";
import { motion } from "motion/react";
import { FileSpreadsheet, FolderOpen, Link, Sparkles, HelpCircle, ArrowRightLeft } from "lucide-react";

export default function DatabaseComparison() {
  const [hoveredCustomerId, setHoveredCustomerId] = useState<string | null>(null);
  const [nosqlExpandedNode, setNosqlExpandedNode] = useState<"doc1" | "doc2">("doc1");

  const customers = [
    { id: "C-1", name: "Sarah Connor", city: "LA" },
    { id: "C-2", name: "Miles Dyson", city: "Pasadena" }
  ];

  const orders = [
    { orderId: "O-901", customerId: "C-1", item: "Leather Jacket", price: 250 },
    { orderId: "O-902", customerId: "C-1", item: "Sunglasses", price: 45 },
    { orderId: "O-903", customerId: "C-2", item: "Microprocessor", price: 1200 }
  ];

  const nosqlDocuments = {
    doc1: {
      _id: "65cb938fae1",
      name: "Sarah Connor",
      city: "Los Angeles",
      interests: ["Defeating cyborgs", "Survival training"],
      contact: {
        phone: "555-0192",
        secure: true
      },
      __comment: "// Strict types not required!"
    },
    doc2: {
      _id: "65cb938fae2",
      name: "Miles Dyson",
      title: "Lead Architect",
      company: "Cyberdyne Systems",
      team_size: 14,
      skills: ["AI Systems", "Neural Networks"],
      __comment: "// Totally unique fields!"
    }
  };

  return (
    <section id="sql-nosql" className="py-20 px-4 md:px-8 bg-slate-950 border-t border-slate-900 relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-xs text-cyan-400 font-semibold uppercase tracking-wider">
            Concept #6
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white font-display mt-2 mb-4">
            Relational (SQL) vs. Non-Relational (NoSQL)
          </h2>
          <p className="text-slate-400 text-sm md:text-base">
            Where do you put your structured columns and fields? Databases generally fall into two primary paradigms: rigid relational tables or highly flexible document trees.
          </p>
        </div>

        {/* Side by Side interactive comparison blocks */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          
          {/* Relational (SQL) Card */}
          <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 md:p-8 flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-center mb-6">
                <span className="text-[10px] font-mono text-cyan-400 px-2 py-0.5 rounded bg-cyan-950/20 border border-cyan-900/30 font-bold">
                  RELATIONAL (SQL)
                </span>
                <span className="text-xs font-mono text-slate-500">Excel Analogy</span>
              </div>

              <h3 className="text-xl font-bold text-white font-display mb-3 flex items-center gap-2">
                <FileSpreadsheet className="h-5 w-5 text-cyan-400" />
                The Linked Sheets Table
              </h3>

              <p className="text-slate-400 text-xs md:text-sm leading-relaxed mb-6">
                Data is locked into strict tables, columns, and rows. You connect sheets using matching IDs (called <strong>Foreign Keys</strong>) and query relationships using <strong>JOINS</strong>.
              </p>

              {/* Analogy banner */}
              <div className="p-3.5 bg-slate-950 rounded-xl border border-slate-800/80 mb-6 text-xs text-slate-300">
                <strong>Analogy:</strong> An Excel workbook with linked sheets—a "Customers" sheet and an "Orders" sheet, connected by a unique Customer ID column.
              </div>

              {/* Interactive join demonstration tables */}
              <div className="space-y-4 relative bg-slate-950/40 p-4 rounded-xl border border-slate-800/40">
                <div className="text-[9px] font-mono text-slate-500 uppercase tracking-wider mb-2">
                  Hover over Customer Row to trace primary-foreign JOIN relationship:
                </div>

                {/* Customers Table */}
                <div className="border border-slate-800 rounded-lg overflow-hidden bg-slate-950/60">
                  <div className="bg-slate-900 px-3 py-1.5 text-[9px] font-mono text-slate-400 uppercase font-bold border-b border-slate-800">
                    Customers Table
                  </div>
                  <div className="divide-y divide-slate-800 text-[11px] font-mono">
                    {customers.map((c) => (
                      <div
                        key={c.id}
                        onMouseEnter={() => setHoveredCustomerId(c.id)}
                        onMouseLeave={() => setHoveredCustomerId(null)}
                        className={`px-3 py-2 flex justify-between cursor-pointer transition-colors ${
                          hoveredCustomerId === c.id ? "bg-cyan-500/10 text-cyan-400" : "text-slate-300"
                        }`}
                      >
                        <span className="font-bold">{c.id}</span>
                        <span>{c.name}</span>
                        <span className="text-slate-500">{c.city}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Link icon showing relationship path */}
                <div className="flex justify-center my-1.5">
                  <Link className={`h-4.5 w-4.5 transition-colors ${hoveredCustomerId ? "text-cyan-400 animate-pulse" : "text-slate-700"}`} />
                </div>

                {/* Orders Table */}
                <div className="border border-slate-800 rounded-lg overflow-hidden bg-slate-950/60">
                  <div className="bg-slate-900 px-3 py-1.5 text-[9px] font-mono text-slate-400 uppercase font-bold border-b border-slate-800 flex justify-between">
                    <span>Orders Table</span>
                    <span className="text-[8px] text-slate-500">Foreign Key: customerId</span>
                  </div>
                  <div className="divide-y divide-slate-800 text-[11px] font-mono">
                    {orders.map((o) => {
                      const isLinked = hoveredCustomerId === o.customerId;
                      return (
                        <div
                          key={o.orderId}
                          className={`px-3 py-2 grid grid-cols-12 transition-colors ${
                            isLinked ? "bg-cyan-500/10 text-cyan-400" : "text-slate-400"
                          }`}
                        >
                          <span className="col-span-2 font-bold">{o.orderId}</span>
                          <span className="col-span-3 text-[10px] font-semibold text-slate-500">{o.customerId}</span>
                          <span className="col-span-5 truncate">{o.item}</span>
                          <span className="col-span-2 text-right">${o.price}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 text-[10px] text-slate-500 font-mono">
              Database Examples: PostgreSQL, MySQL, SQLite, Cloud SQL
            </div>
          </div>

          {/* Non-Relational (NoSQL) Card */}
          <div className="bg-slate-900/40 border border-slate-800 rounded-2xl p-6 md:p-8 flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-center mb-6">
                <span className="text-[10px] font-mono text-purple-400 px-2 py-0.5 rounded bg-purple-950/20 border border-purple-900/30 font-bold">
                  NON-RELATIONAL (NOSQL)
                </span>
                <span className="text-xs font-mono text-slate-500">Filing Cabinet Analogy</span>
              </div>

              <h3 className="text-xl font-bold text-white font-display mb-3 flex items-center gap-2">
                <FolderOpen className="h-5 w-5 text-purple-400" />
                The Flexible Document Cabinet
              </h3>

              <p className="text-slate-400 text-xs md:text-sm leading-relaxed mb-6">
                No strict layouts! Data is saved as separate self-contained documents (often JSON format). Each folder can contain completely custom variables without breaking the system.
              </p>

              {/* Analogy banner */}
              <div className="p-3.5 bg-slate-950 rounded-xl border border-slate-800/80 mb-6 text-xs text-slate-300">
                <strong>Analogy:</strong> A legal filing cabinet where each folder contains customized forms—one dossier has extra tax files, while another only has a contact note.
              </div>

              {/* Interactive JSON structure viewport */}
              <div className="bg-slate-950 rounded-xl border border-slate-800 p-4 font-mono text-xs text-slate-400 space-y-4">
                <div className="flex justify-between items-center border-b border-slate-900 pb-2">
                  <span className="text-[9px] text-slate-500 uppercase tracking-wider">
                    Document JSON Dossier:
                  </span>
                  <div className="flex gap-1">
                    <button
                      onClick={() => setNosqlExpandedNode("doc1")}
                      className={`px-2 py-0.5 rounded text-[10px] font-bold cursor-pointer transition-all ${
                        nosqlExpandedNode === "doc1" ? "bg-purple-500 text-slate-950" : "bg-slate-900 hover:bg-slate-850"
                      }`}
                    >
                      Dossier_Sarah.json
                    </button>
                    <button
                      onClick={() => setNosqlExpandedNode("doc2")}
                      className={`px-2 py-0.5 rounded text-[10px] font-bold cursor-pointer transition-all ${
                        nosqlExpandedNode === "doc2" ? "bg-purple-500 text-slate-950" : "bg-slate-900 hover:bg-slate-850"
                      }`}
                    >
                      Dossier_Miles.json
                    </button>
                  </div>
                </div>

                {/* Preformatted dynamic rendering */}
                <pre className="text-[10px] md:text-[11px] text-purple-300 max-h-[220px] overflow-y-auto font-mono whitespace-pre bg-slate-950/50 p-2.5 rounded border border-slate-900">
                  {JSON.stringify(nosqlDocuments[nosqlExpandedNode], null, 2)}
                </pre>
              </div>
            </div>

            <div className="mt-6 text-[10px] text-slate-500 font-mono">
              Database Examples: MongoDB, Firestore, Firebase, Redis
            </div>
          </div>

        </div>

        {/* Detailed Metrics Comparison Table */}
        <div className="border border-slate-800 rounded-2xl bg-slate-900/10 overflow-hidden max-w-4xl mx-auto">
          <div className="p-4 bg-slate-900/60 border-b border-slate-800 flex items-center gap-2">
            <ArrowRightLeft className="h-4.5 w-4.5 text-cyan-400" />
            <h4 className="text-sm font-bold text-white font-display">
              Feature Comparison Matrix
            </h4>
          </div>

          <div className="grid grid-cols-3 bg-slate-950 text-[10px] font-mono text-slate-400 uppercase py-2.5 px-4 border-b border-slate-900 tracking-wider">
            <span>Core Dimension</span>
            <span>SQL Relational</span>
            <span>NoSQL Document</span>
          </div>

          <div className="divide-y divide-slate-900 text-xs text-slate-300">
            <div className="grid grid-cols-3 py-3 px-4 items-center">
              <span className="font-semibold text-slate-400 font-mono text-[11px]">Primary Layout</span>
              <span>Rigid tabular rows & columns</span>
              <span>Flexible trees (JSON document)</span>
            </div>
            <div className="grid grid-cols-3 py-3 px-4 items-center">
              <span className="font-semibold text-slate-400 font-mono text-[11px]">Flexibility</span>
              <span>Strict schema. Requires migrations.</span>
              <span>Dynamic schema. Insert anything.</span>
            </div>
            <div className="grid grid-cols-3 py-3 px-4 items-center">
              <span className="font-semibold text-slate-400 font-mono text-[11px]">Joins / Links</span>
              <span>Extremely powerful & safe JOINS</span>
              <span>Harder. Prefers copying duplicated data.</span>
            </div>
            <div className="grid grid-cols-3 py-3 px-4 items-center">
              <span className="font-semibold text-slate-400 font-mono text-[11px]">Best Use Case</span>
              <span>Financial transactions, ERP, analytics</span>
              <span>User profiles, chat rooms, inventory feeds</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
