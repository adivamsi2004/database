import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Laptop, Cpu, Database, KeyRound, Utensils, MessageSquare, ShieldAlert, CheckCircle2 } from "lucide-react";

interface Step {
  title: string;
  subtitle: string;
  description: string;
  analogy: string;
  role: string;
  statusText: string;
}

export default function InteractionChain() {
  const [activeStep, setActiveStep] = useState(0);
  const [isTracing, setIsTracing] = useState(false);
  const [historyLogs, setHistoryLogs] = useState<string[]>(["System initialized. Ready to receive requests."]);

  const steps: Step[] = [
    {
      role: "Client",
      title: "1. The Request",
      subtitle: "Browser initiates",
      description: "You click 'Add to Cart' or 'Sign In'. Your browser bundles this action into an HTTP Request and sends it over the internet.",
      analogy: "You look at the menu and tell the Waiter what food you want to order.",
      statusText: "Client generated: POST /cart { item: 'Hoodie' }",
    },
    {
      role: "API",
      title: "2. The Gatekeeper",
      subtitle: "Routing & Auth Checks",
      description: "The API (Application Programming Interface) receives the request first. It verifies you are allowed to make this request (Authentication) and routes it to the correct department.",
      analogy: "The Waiter checks if the kitchen is still open and writes down your order correctly.",
      statusText: "API verified token. Routing to OrderServer...",
    },
    {
      role: "Server",
      title: "3. The Brains",
      subtitle: "Business Logic",
      description: "The server receives the filtered request. It computes what to do—calculating prices, validating stock counts, and formatting the command.",
      analogy: "The head chef reads the ticket, schedules the meal prep, and checks which fridge contains the ingredients.",
      statusText: "Server checking stock. Stock available. Structuring database write...",
    },
    {
      role: "Database",
      title: "4. The Warehouse",
      subtitle: "Hard Disk Persist",
      description: "The database executes the secure SQL or NoSQL command to lock down the changes in physical, long-term storage.",
      analogy: "The kitchen assistant goes to the storage pantry, grabs the items, and updates the inventory logbook.",
      statusText: "DB transaction committed: INSERT INTO order_items (id, item)...",
    },
    {
      role: "Response",
      title: "5. The Response",
      subtitle: "Delivery Completed",
      description: "The server structures the success status (e.g., 200 OK) and sends the response back through the API to your browser, updating your screen.",
      analogy: "The Waiter brings the piping hot food plate directly back to your table. Success!",
      statusText: "HTTP/1.1 201 Created. Returning updated JSON payload to client.",
    },
  ];

  const runFullTrace = () => {
    if (isTracing) return;
    setIsTracing(true);
    setActiveStep(0);
    setHistoryLogs(["Initiating full network trace..."]);

    const logMessages = [
      "Client initiated request: GET /api/data",
      "API verified Authorization Bearer token: APPROVED",
      "Server processing backend logic: computing metrics",
      "Database read: fetched records matching criteria (1.2ms)",
      "Response complete: rendered 200 OK payload returned to browser"
    ];

    let current = 0;
    const interval = setInterval(() => {
      current++;
      if (current < steps.length) {
        setActiveStep(current);
        setHistoryLogs(prev => [...prev, logMessages[current]]);
      } else {
        clearInterval(interval);
        setIsTracing(false);
        setHistoryLogs(prev => [...prev, "Trace finished. Network cycle complete! ✅"]);
      }
    }, 1400);
  };

  return (
    <section id="chain" className="py-20 px-4 md:px-8 bg-slate-950 border-t border-slate-900 relative">
      <div className="absolute top-0 left-1/4 w-[400px] h-[400px] bg-blue-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-xs text-blue-400 font-semibold uppercase tracking-wider">
            Concept #2
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white font-display mt-2 mb-4">
            The Interaction Chain
          </h2>
          <p className="text-slate-400 text-sm md:text-base">
            Data doesn't just instantly appear on your screen. It travels through a structured line of command. Understanding this pipeline helps demystify why APIs and backends exist.
          </p>
        </div>

        {/* Restaurant Analogy banner */}
        <div className="mb-12 bg-slate-900/40 border border-slate-800 rounded-xl p-6 flex flex-col md:flex-row items-center gap-6 max-w-4xl mx-auto">
          <div className="p-4 rounded-xl bg-blue-950/50 text-blue-400 shrink-0">
            <Utensils className="h-8 w-8" />
          </div>
          <div>
            <h4 className="text-base font-bold text-white font-display mb-1">
              The Restaurant Analogy (Simplifying Backend)
            </h4>
            <p className="text-slate-300 text-xs md:text-sm leading-relaxed">
              When ordering food, you don't run into the kitchen yourself. You (<strong>Client</strong>) order through a Waiter (<strong>API</strong>). The waiter walks to the Kitchen (<strong>Server/Database</strong>) which handles the cooking, and the waiter delivers the finished plate back to you (<strong>Response</strong>).
            </p>
          </div>
        </div>

        {/* Dynamic Nodes Flow Map */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-12">
          {/* Interactive Node Graph */}
          <div className="lg:col-span-7 bg-slate-900/40 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between min-h-[350px]">
            <div>
              <div className="flex justify-between items-center mb-6">
                <span className="font-mono text-[10px] text-slate-500 uppercase tracking-widest">
                  Live Flow Visualizer
                </span>
                <button
                  onClick={runFullTrace}
                  disabled={isTracing}
                  className="px-4 py-1.5 rounded-lg bg-blue-600 disabled:bg-slate-800 text-white font-semibold text-xs hover:bg-blue-500 transition-all flex items-center gap-2 cursor-pointer"
                >
                  {isTracing ? "Tracing Network..." : "Start Auto Trace"}
                </button>
              </div>

              {/* Sequential Nodes */}
              <div className="grid grid-cols-5 gap-2 relative py-8">
                {/* SVG path connecting nodes */}
                <div className="absolute top-[52px] left-[10%] right-[10%] h-[2px] bg-slate-800 -z-0 pointer-events-none">
                  {/* Glowing line filled based on active step */}
                  <motion.div
                    className="h-full bg-blue-500 shadow-[0_0_10px_#3b82f6]"
                    initial={{ width: "0%" }}
                    animate={{ width: `${(activeStep / (steps.length - 1)) * 100}%` }}
                    transition={{ duration: 0.5 }}
                  />
                </div>

                {steps.map((step, idx) => {
                  const isActive = idx === activeStep;
                  const isCompleted = idx < activeStep;

                  let IconComponent = Laptop;
                  if (idx === 1) IconComponent = KeyRound;
                  if (idx === 2) IconComponent = Cpu;
                  if (idx === 3) IconComponent = Database;
                  if (idx === 4) IconComponent = CheckCircle2;

                  return (
                    <button
                      key={idx}
                      onClick={() => !isTracing && setActiveStep(idx)}
                      className="flex flex-col items-center focus:outline-none z-10 cursor-pointer group"
                    >
                      <motion.div
                        animate={{
                          scale: isActive ? 1.15 : 1,
                          borderColor: isActive ? "#3b82f6" : isCompleted ? "#10b981" : "#1e293b",
                          backgroundColor: isActive ? "#0f172a" : "#020617"
                        }}
                        className={`w-10 h-10 md:w-14 md:h-14 rounded-full border-2 flex items-center justify-center transition-all shadow-lg ${
                          isActive
                            ? "text-blue-400 shadow-blue-500/20"
                            : isCompleted
                            ? "text-emerald-400"
                            : "text-slate-500 group-hover:text-slate-300"
                        }`}
                      >
                        <IconComponent className="h-4.5 w-4.5 md:h-6 md:w-6" />
                      </motion.div>
                      <span className={`text-[10px] md:text-xs font-display font-medium mt-2 transition-all ${
                        isActive ? "text-blue-400" : isCompleted ? "text-slate-300" : "text-slate-500"
                      }`}>
                        {step.role}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Micro logs window */}
            <div className="bg-slate-950 rounded-xl border border-slate-800 p-4 font-mono text-xs text-slate-400 mt-6 min-h-[140px] flex flex-col justify-between">
              <div>
                <div className="text-[10px] text-slate-500 uppercase tracking-widest border-b border-slate-800 pb-2 mb-2 flex justify-between">
                  <span>Terminal Pipeline Log</span>
                  <span className="text-blue-400">ACTIVE_ROUTE</span>
                </div>
                <div className="space-y-1 max-h-[75px] overflow-y-auto">
                  {historyLogs.map((log, idx) => (
                    <div key={idx} className="flex gap-2 items-center">
                      <span className="text-slate-600 text-[10px] shrink-0">[{idx}]</span>
                      <span className={idx === historyLogs.length - 1 ? "text-blue-400 font-bold" : "text-slate-400"}>
                        {log}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="text-[10px] text-slate-500 flex justify-between items-center pt-2 border-t border-slate-900 mt-2">
                <span>Latency: 28ms</span>
                <span>Type: JSON Payload</span>
              </div>
            </div>
          </div>

          {/* Details & Analogy Panel */}
          <div className="lg:col-span-5 bg-slate-900/40 border border-slate-800 rounded-2xl p-6 md:p-8 flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div>
                  <span className="inline-block text-[10px] font-mono px-2 py-0.5 rounded bg-blue-950 text-blue-400 border border-blue-900/50 uppercase">
                    ACTIVE STAGE: {steps[activeStep].role}
                  </span>
                  <h3 className="text-xl md:text-2xl font-bold text-white font-display mt-3">
                    {steps[activeStep].title}
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">
                    {steps[activeStep].subtitle}
                  </p>
                </div>

                <p className="text-slate-300 text-xs md:text-sm leading-relaxed">
                  {steps[activeStep].description}
                </p>

                {/* Specific Analogy item */}
                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800/80">
                  <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1 flex items-center gap-1.5">
                    <Utensils className="h-3.5 w-3.5 text-blue-400" />
                    Analogy Translation:
                  </h4>
                  <p className="text-slate-300 text-xs leading-relaxed italic">
                    "{steps[activeStep].analogy}"
                  </p>
                </div>

                {/* Technical representation badge */}
                <div className="p-3 bg-slate-900 border border-slate-800 rounded-lg">
                  <div className="text-[9px] font-mono text-slate-500 uppercase tracking-widest mb-1">
                    Raw Packet Output:
                  </div>
                  <code className="text-[11px] font-mono text-emerald-400 break-all block">
                    {steps[activeStep].statusText}
                  </code>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Stepper progress dots */}
            <div className="flex gap-1.5 justify-center mt-6">
              {steps.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveStep(idx)}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    idx === activeStep ? "w-6 bg-blue-500" : "w-1.5 bg-slate-800 hover:bg-slate-700"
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
