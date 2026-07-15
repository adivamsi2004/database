import { motion } from "motion/react";
import { Laptop, Cpu, Database, KeyRound, ArrowRight, Clock } from "lucide-react";

export default function HeroSection() {
  // We'll define keyframes for the moving packet along the simplified loop coordinates
  // Path: Client (15%, 50%) -> API (38%, 50%) -> Server (62%, 50%) -> Database (85%, 50%) -> return below
  return (
    <section id="hero" className="relative min-h-[90vh] flex flex-col items-center justify-center pt-24 pb-16 px-4 md:px-8 bg-slate-950 overflow-hidden">
      {/* Background radial gradient for tech glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 left-1/4 w-[300px] h-[300px] bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-5xl w-full text-center z-10">
        {/* Animated Badges */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-6" id="hero-badges-container">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-xs text-cyan-400 font-mono"
            id="interactive-learning-badge"
          >
            <span className="flex h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
            INTERACTIVE LEARNING SYSTEM
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-xs text-slate-400 font-mono"
            id="reading-time-badge"
          >
            <Clock className="h-3.5 w-3.5 text-indigo-400" />
            <span>EST. READING TIME: <strong className="text-white">12 MINS</strong></span>
          </motion.div>
        </div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-4xl md:text-6xl font-extrabold tracking-tight text-white font-display mb-6 leading-tight"
        >
          Understand How <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-400">Data Really Moves</span>
        </motion.h1>

        {/* Subhead */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-base md:text-xl text-slate-400 max-w-3xl mx-auto mb-10 leading-relaxed font-sans"
        >
          Learn the core concepts of databases, APIs, and modern backend architectures through beautiful interactive diagrams, real-life analogies, and live visual playgrounds. Designed for visual learners.
        </motion.p>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-wrap items-center justify-center gap-4 mb-16"
        >
          <a
            href="#basics"
            className="px-6 py-3.5 bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-semibold rounded-lg shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/35 hover:scale-[1.02] transition-all flex items-center gap-2 text-sm md:text-base cursor-pointer"
          >
            Start Exploring
            <ArrowRight className="h-4 w-4" />
          </a>
          <a
            href="#recap"
            className="px-6 py-3.5 bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-all text-sm md:text-base"
          >
            See System Map
          </a>
        </motion.div>

        {/* Interactive Hero Flowchart */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="relative max-w-4xl mx-auto p-6 md:p-10 rounded-2xl bg-slate-900/60 border border-slate-800/80 backdrop-blur-md shadow-2xl"
        >
          <div className="absolute top-3 right-4 font-mono text-[10px] text-slate-500 tracking-widest uppercase">
            LIVE PREVIEW ENGINE
          </div>

          <div className="grid grid-cols-4 gap-2 md:gap-6 relative min-h-[160px] items-center">
            {/* SVG Path Overlay for Animated Packet */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ minHeight: "160px" }}>
              <defs>
                <linearGradient id="cyan-glow" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.2" />
                  <stop offset="50%" stopColor="#06b6d4" stopOpacity="1" />
                  <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.2" />
                </linearGradient>
              </defs>

              {/* Connecting line path */}
              <motion.path
                d="M 60 80 Q 150 80 230 80 T 400 80 T 570 80"
                className="hidden md:block"
                fill="none"
                stroke="#1e293b"
                strokeWidth="2"
                strokeDasharray="4 4"
              />

              {/* Responsive custom-built dots animating along lines */}
              {/* We can simulate a pulse using framer motion divs placed relative to the flex layout instead of complex SVG coordinates that break on resize. This is a robust and responsive design pattern! */}
            </svg>

            {/* Node 1: Client */}
            <div className="flex flex-col items-center z-10">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="relative flex items-center justify-center w-14 h-14 md:w-20 md:h-20 rounded-2xl bg-slate-950 border-2 border-slate-800 shadow-xl text-cyan-400"
              >
                <div className="absolute -inset-1 rounded-2xl bg-cyan-500/10 blur-md opacity-0 group-hover:opacity-100 transition-opacity" />
                <Laptop className="h-6 w-6 md:h-9 md:w-9" />
              </motion.div>
              <span className="mt-3 font-display font-medium text-xs md:text-sm text-slate-200">1. Client</span>
              <span className="font-mono text-[10px] text-slate-500 mt-0.5">Your Browser</span>
            </div>

            {/* Node 2: API Gateway */}
            <div className="flex flex-col items-center z-10">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="relative flex items-center justify-center w-14 h-14 md:w-20 md:h-20 rounded-2xl bg-slate-950 border-2 border-slate-800 shadow-xl text-amber-400"
              >
                <KeyRound className="h-6 w-6 md:h-9 md:w-9" />
              </motion.div>
              <span className="mt-3 font-display font-medium text-xs md:text-sm text-slate-200">2. API</span>
              <span className="font-mono text-[10px] text-slate-500 mt-0.5">The Gateway</span>
            </div>

            {/* Node 3: Server */}
            <div className="flex flex-col items-center z-10">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="relative flex items-center justify-center w-14 h-14 md:w-20 md:h-20 rounded-2xl bg-slate-950 border-2 border-slate-800 shadow-xl text-blue-400"
              >
                <Cpu className="h-6 w-6 md:h-9 md:w-9" />
              </motion.div>
              <span className="mt-3 font-display font-medium text-xs md:text-sm text-slate-200">3. Server</span>
              <span className="font-mono text-[10px] text-slate-500 mt-0.5">Application Logics</span>
            </div>

            {/* Node 4: Database */}
            <div className="flex flex-col items-center z-10">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="relative flex items-center justify-center w-14 h-14 md:w-20 md:h-20 rounded-2xl bg-slate-950 border-2 border-slate-800 shadow-xl text-indigo-400"
              >
                <Database className="h-6 w-6 md:h-9 md:w-9" />
              </motion.div>
              <span className="mt-3 font-display font-medium text-xs md:text-sm text-slate-200">4. Database</span>
              <span className="font-mono text-[10px] text-slate-500 mt-0.5">Structured Storage</span>
            </div>
          </div>

          {/* Animating Data Pulses (Using relative absolute containers so they scale perfectly on mobile!) */}
          <div className="absolute top-[40px] md:top-[68px] left-[15%] right-[15%] h-1 pointer-events-none">
            {/* Request Packet (Cyan) going left to right */}
            <motion.div
              animate={{
                left: ["0%", "100%"],
                opacity: [0, 1, 1, 0]
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "linear"
              }}
              className="absolute -top-1.5 w-4 h-4 bg-cyan-400 rounded-full flex items-center justify-center shadow-lg shadow-cyan-400/50"
            >
              <span className="absolute w-8 h-8 bg-cyan-400/30 rounded-full animate-ping" />
              <span className="text-[7px] font-bold text-slate-950">REQ</span>
            </motion.div>

            {/* Response Packet (Teal) going right to left with a half cycle delay */}
            <motion.div
              animate={{
                right: ["0%", "100%"],
                opacity: [0, 1, 1, 0]
              }}
              transition={{
                duration: 4,
                delay: 2,
                repeat: Infinity,
                ease: "linear"
              }}
              className="absolute -top-1.5 w-4 h-4 bg-teal-400 rounded-full flex items-center justify-center shadow-lg shadow-teal-400/50"
            >
              <span className="absolute w-8 h-8 bg-teal-400/30 rounded-full animate-ping" />
              <span className="text-[7px] font-bold text-slate-950">RES</span>
            </motion.div>
          </div>

          {/* Ambient captions detailing the packet flow */}
          <div className="mt-8 flex justify-between items-center bg-slate-950/60 p-3.5 rounded-xl border border-slate-800/50 max-w-lg mx-auto">
            <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
              <span className="h-2 w-2 rounded-full bg-cyan-400" />
              <span>Request: Fetch profiles</span>
            </div>
            <div className="h-4 w-px bg-slate-800" />
            <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
              <span className="h-2 w-2 rounded-full bg-teal-400" />
              <span>Response: Return User JSON</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Wave bottom decoration */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-slate-900 to-transparent pointer-events-none" />
    </section>
  );
}
