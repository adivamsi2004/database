import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Hotel, Send, ArrowRight, ArrowLeft, RefreshCw, Layers } from "lucide-react";

interface ApiEndpoint {
  method: "GET" | "POST" | "PUT" | "DELETE";
  path: string;
  description: string;
  analogy: string;
  payload?: string;
  successResponse: {
    status: number;
    statusText: string;
    body: string;
  };
}

export default function RestApi() {
  const [selectedEndpointIdx, setSelectedEndpointIdx] = useState(0);
  const [isSending, setIsSending] = useState(false);
  const [animationState, setAnimationState] = useState<"idle" | "requesting" | "processing" | "responding" | "completed">("idle");
  const [responseLog, setResponseLog] = useState<{ status?: number; statusText?: string; body?: string } | null>(null);

  const endpoints: ApiEndpoint[] = [
    {
      method: "GET",
      path: "/rooms",
      description: "Fetches a list of all available rooms and pricing structures from the database.",
      analogy: "Reading the hotel lobby menu or price sheet to see what rooms are open for booking.",
      successResponse: {
        status: 200,
        statusText: "OK",
        body: JSON.stringify([
          { number: 101, type: "Deluxe Suite", price: 150, available: true },
          { number: 102, type: "Standard Twin", price: 95, available: true }
        ], null, 2)
      }
    },
    {
      method: "POST",
      path: "/bookings",
      description: "Submits new data payload to book a room. Creates a brand new record inside the reservation table.",
      analogy: "Filling out a blank check-in form and handing it to the front desk receptionist to get a room key.",
      payload: JSON.stringify({ guestName: "Sarah Connor", roomNumber: 101, days: 3 }, null, 2),
      successResponse: {
        status: 201,
        statusText: "Created",
        body: JSON.stringify({ bookingId: "B-9201", confirmed: true, checkedIn: false }, null, 2)
      }
    },
    {
      method: "PUT",
      path: "/bookings/B-9201",
      description: "Updates an existing booking completely (such as extending the stay count).",
      analogy: "Asking the front desk clerk to alter your reservation papers to extend your checkout from Friday to Sunday.",
      payload: JSON.stringify({ days: 5 }, null, 2),
      successResponse: {
        status: 200,
        statusText: "OK",
        body: JSON.stringify({ bookingId: "B-9201", updatedDays: 5, status: "Modification confirmed" }, null, 2)
      }
    },
    {
      method: "DELETE",
      path: "/bookings/B-9201",
      description: "Cancels and purges the booking from active records. Deletes the database row.",
      analogy: "Checking out early or canceling your reservation. The clerk tears up the form or marks it closed.",
      successResponse: {
        status: 204,
        statusText: "No Content (Deleted)",
        body: "// Record deleted from database. No payload returned."
      }
    }
  ];

  const handleSend = () => {
    if (isSending) return;
    setIsSending(true);
    setResponseLog(null);

    // Sequence animation stages
    // 1. Requesting (packet travels to server)
    setAnimationState("requesting");

    setTimeout(() => {
      // 2. Processing (server calculations)
      setAnimationState("processing");

      setTimeout(() => {
        // 3. Responding (packet travels back)
        setAnimationState("responding");

        setTimeout(() => {
          // 4. Completed
          setAnimationState("completed");
          setResponseLog(endpoints[selectedEndpointIdx].successResponse);
          setIsSending(false);
        }, 1000);
      }, 1000);
    }, 1000);
  };

  const currentApi = endpoints[selectedEndpointIdx];

  const getBadgeColor = (method: "GET" | "POST" | "PUT" | "DELETE") => {
    switch (method) {
      case "GET": return "bg-blue-950 text-blue-400 border-blue-900/40";
      case "POST": return "bg-emerald-950 text-emerald-400 border-emerald-900/40";
      case "PUT": return "bg-amber-950 text-amber-400 border-amber-900/40";
      case "DELETE": return "bg-rose-950 text-rose-400 border-rose-900/40";
    }
  };

  const getParticleColor = (method: "GET" | "POST" | "PUT" | "DELETE") => {
    switch (method) {
      case "GET": return "bg-blue-400 shadow-blue-400/55";
      case "POST": return "bg-emerald-400 shadow-emerald-400/55";
      case "PUT": return "bg-amber-400 shadow-amber-400/55";
      case "DELETE": return "bg-rose-400 shadow-rose-400/55";
    }
  };

  return (
    <section id="rest" className="py-20 px-4 md:px-8 bg-slate-950 border-t border-slate-900 relative">
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-cyan-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="font-mono text-xs text-cyan-400 font-semibold uppercase tracking-wider">
            Concept #4
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white font-display mt-2 mb-4">
            REST APIs & HTTP Methods
          </h2>
          <p className="text-slate-400 text-sm md:text-base">
            If a database is a library catalog, a <strong>REST API</strong> is the standardized front desk. It governs the specific verbs and routes the client can use to communicate with the kitchen backend.
          </p>
        </div>

        {/* Hotel Front Desk Analogy */}
        <div className="mb-12 bg-slate-900/40 border border-slate-800 rounded-xl p-6 flex flex-col md:flex-row items-center gap-6 max-w-4xl mx-auto">
          <div className="p-4 rounded-xl bg-cyan-950/50 text-cyan-400 shrink-0">
            <Hotel className="h-8 w-8" />
          </div>
          <div>
            <h4 className="text-base font-bold text-white font-display mb-1">
              The Hotel Front Desk Analogy
            </h4>
            <p className="text-slate-300 text-xs md:text-sm leading-relaxed">
              Think of a hotel's reception desk. Guests don't wander private rooms finding sheets. Instead, all interaction follows standard requests: checking in (<strong>POST</strong>), looking up room rates (<strong>GET</strong>), altering your checkout (<strong>PUT</strong>), or canceling your reservation (<strong>DELETE</strong>) using uniform forms.
            </p>
          </div>
        </div>

        {/* Interactive Endpoint UI Splitter */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Endpoint selection menu */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-widest text-slate-500 mb-3">
              HTTP REQUEST BLOCKS
            </h4>
            
            {endpoints.map((endpoint, idx) => (
              <button
                key={idx}
                onClick={() => { setSelectedEndpointIdx(idx); setResponseLog(null); setAnimationState("idle"); }}
                className={`w-full p-3 rounded-xl border text-left transition-all cursor-pointer flex items-center justify-between ${
                  selectedEndpointIdx === idx
                    ? "bg-slate-900 border-cyan-500/50 text-white shadow-md"
                    : "bg-slate-950/50 border-slate-900 text-slate-400 hover:border-slate-800 hover:text-slate-200"
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-extrabold border shrink-0 ${getBadgeColor(endpoint.method)}`}>
                    {endpoint.method}
                  </span>
                  <span className="font-mono text-xs text-slate-200 truncate font-semibold">
                    {endpoint.path}
                  </span>
                </div>
                <Layers className={`h-4 w-4 shrink-0 transition-opacity ${selectedEndpointIdx === idx ? "opacity-100 text-cyan-400" : "opacity-30"}`} />
              </button>
            ))}

            {/* Current endpoint details card */}
            <div className="p-5 rounded-xl bg-slate-900/30 border border-slate-800/60 mt-4">
              <h4 className="text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5 font-display">
                Verbal Explanation
              </h4>
              <p className="text-slate-400 text-xs leading-relaxed">
                {currentApi.description}
              </p>
              <div className="mt-4 pt-3 border-t border-slate-800/80">
                <span className="text-[10px] font-semibold text-slate-500 uppercase block font-mono">
                  Hotel Equivalent:
                </span>
                <p className="text-slate-300 text-xs mt-1 italic font-sans">
                  "{currentApi.analogy}"
                </p>
              </div>
            </div>
          </div>

          {/* Real-time Packet pipeline visualizer */}
          <div className="lg:col-span-8 bg-slate-900/40 border border-slate-800 rounded-2xl p-6 md:p-8 flex flex-col justify-between">
            
            {/* Live diagram area */}
            <div className="relative border border-slate-800 bg-slate-950 rounded-xl p-6 overflow-hidden min-h-[220px] flex flex-col justify-between">
              
              {/* Header indicators */}
              <div className="flex justify-between items-center text-[10px] font-mono text-slate-500 uppercase tracking-wider border-b border-slate-900 pb-3 z-10">
                <span>1. Browser (Client)</span>
                <span className="text-cyan-400 px-1.5 py-0.5 rounded bg-cyan-950/20 border border-cyan-800/40">
                  ROUTE: {currentApi.path}
                </span>
                <span>2. API Gateway (Server)</span>
              </div>

              {/* The Travel Pipe Network */}
              <div className="relative py-8 flex justify-between items-center z-10">
                {/* Client Terminal Icon */}
                <div className="text-center">
                  <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-300 mx-auto">
                    💻
                  </div>
                  <span className="text-[10px] font-mono text-slate-400 mt-1.5 block">Client</span>
                </div>

                {/* Main physical channel pipes */}
                <div className="flex-1 relative mx-4 h-6 border-y border-slate-800 bg-slate-900/25 rounded-full overflow-hidden flex items-center">
                  {/* Pipeline inner text indicators */}
                  <div className="absolute inset-0 flex justify-between px-6 items-center pointer-events-none">
                    <span className="text-[8px] font-mono text-slate-600 uppercase">REQ PIPELINE</span>
                    <span className="text-[8px] font-mono text-slate-600 uppercase">RES PIPELINE</span>
                  </div>

                  {/* Animated packets floating along the pipes */}
                  {animationState === "requesting" && (
                    <motion.div
                      initial={{ left: "0%" }}
                      animate={{ left: "100%" }}
                      transition={{ duration: 1, ease: "easeInOut" }}
                      className={`absolute w-3.5 h-3.5 rounded-full flex items-center justify-center ${getParticleColor(currentApi.method)}`}
                    >
                      <span className="absolute w-6 h-6 bg-cyan-500/20 rounded-full animate-ping" />
                    </motion.div>
                  )}

                  {animationState === "responding" && (
                    <motion.div
                      initial={{ right: "0%" }}
                      animate={{ right: "100%" }}
                      transition={{ duration: 1, ease: "easeInOut" }}
                      className="absolute w-3.5 h-3.5 bg-emerald-400 rounded-full flex items-center justify-center shadow-lg shadow-emerald-400/50"
                    >
                      <span className="absolute w-6 h-6 bg-emerald-500/20 rounded-full animate-ping" />
                    </motion.div>
                  )}
                </div>

                {/* Hotel Front Desk (Server) Icon */}
                <div className="text-center">
                  <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-300 mx-auto">
                    🛎️
                  </div>
                  <span className="text-[10px] font-mono text-slate-400 mt-1.5 block">API Desk</span>
                </div>
              </div>

              {/* Status and Action bar */}
              <div className="flex items-center justify-between border-t border-slate-900 pt-3 z-10">
                <span className="text-xs text-slate-400 font-mono">
                  {animationState === "idle" && "System ready."}
                  {animationState === "requesting" && `Sending packet: [${currentApi.method}]...`}
                  {animationState === "processing" && "Server compiling response payload..."}
                  {animationState === "responding" && "Returning HTTP headers..."}
                  {animationState === "completed" && "Response fully buffered."}
                </span>

                <button
                  onClick={handleSend}
                  disabled={isSending}
                  className="px-4 py-2 bg-cyan-500 hover:bg-cyan-400 disabled:bg-slate-800 disabled:text-slate-500 text-slate-950 font-semibold text-xs rounded-lg flex items-center gap-1.5 transition-all cursor-pointer"
                >
                  <Send className="h-3 w-3" />
                  Fire API Request
                </button>
              </div>
            </div>

            {/* Split Screen showing request payload (if any) and Response Payload */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              
              {/* Request Payload block */}
              <div className="p-4 bg-slate-950 rounded-xl border border-slate-800/80 flex flex-col justify-between min-h-[160px]">
                <div>
                  <div className="text-[9px] font-mono text-slate-500 uppercase tracking-widest border-b border-slate-900 pb-1.5 mb-2 flex justify-between">
                    <span>Request Header</span>
                    <span className="text-blue-400 font-bold">OUTGOING</span>
                  </div>
                  <div className="space-y-1.5">
                    <div className="font-mono text-[11px] text-slate-300">
                      <span className="text-cyan-400 font-bold">{currentApi.method}</span> {currentApi.path} HTTP/1.1
                    </div>
                    <div className="font-mono text-[10px] text-slate-500">
                      Host: dataflow-api.io<br />
                      Content-Type: application/json
                    </div>
                  </div>
                </div>

                {currentApi.payload ? (
                  <div className="mt-2.5">
                    <span className="text-[8px] font-mono text-slate-600 block mb-1">Payload Body (JSON):</span>
                    <pre className="text-[10px] font-mono text-amber-400 bg-slate-900 p-2 rounded max-h-[80px] overflow-y-auto">
                      {currentApi.payload}
                    </pre>
                  </div>
                ) : (
                  <div className="text-[9px] font-mono text-slate-600 mt-2">
                    // No request body payload required for this method type.
                  </div>
                )}
              </div>

              {/* Response Payload block */}
              <div className="p-4 bg-slate-950 rounded-xl border border-slate-800/80 min-h-[160px] flex flex-col justify-between">
                <div>
                  <div className="text-[9px] font-mono text-slate-500 uppercase tracking-widest border-b border-slate-900 pb-1.5 mb-2 flex justify-between">
                    <span>Response Header</span>
                    <span className="text-emerald-400 font-bold">INCOMING</span>
                  </div>

                  <AnimatePresence mode="wait">
                    {responseLog ? (
                      <motion.div
                        key={selectedEndpointIdx}
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="space-y-2"
                      >
                        <div className="font-mono text-xs flex items-center gap-1.5">
                          <span className="px-1.5 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-900 font-bold text-[10px]">
                            {responseLog.status}
                          </span>
                          <span className="text-emerald-400 font-semibold">{responseLog.statusText}</span>
                        </div>
                        <pre className="text-[10px] font-mono text-emerald-400/90 bg-slate-900 p-2 rounded max-h-[100px] overflow-y-auto whitespace-pre">
                          {responseLog.body}
                        </pre>
                      </motion.div>
                    ) : (
                      <div className="text-[10px] font-mono text-slate-600 py-4 leading-relaxed">
                        {isSending ? (
                          <div className="flex items-center gap-2">
                            <RefreshCw className="h-3 w-3 animate-spin text-cyan-400" />
                            <span>Listening on channel port 3000...</span>
                          </div>
                        ) : (
                          "// Click 'Fire API Request' above to stream back response payload JSON headers..."
                        )}
                      </div>
                    )}
                  </AnimatePresence>
                </div>

                {responseLog && (
                  <div className="text-[9px] font-mono text-slate-500 pt-2 border-t border-slate-900/60 mt-2 text-right">
                    Parsed: Success (0.4ms)
                  </div>
                )}
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
