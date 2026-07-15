import { useState, useEffect } from "react";
import { Database, ShieldCheck, Menu, X, ArrowUpCircle } from "lucide-react";
import HeroSection from "./components/HeroSection";
import DatabaseBasics from "./components/DatabaseBasics";
import InteractionChain from "./components/InteractionChain";
import CrudOperations from "./components/CrudOperations";
import RestApi from "./components/RestApi";
import StateManagement from "./components/StateManagement";
import DatabaseComparison from "./components/DatabaseComparison";
import StorageBuckets from "./components/StorageBuckets";
import DataFlowRecap from "./components/DataFlowRecap";

interface NavItem {
  id: string;
  label: string;
}

export default function App() {
  const [activeSection, setActiveSection] = useState<string>("hero");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  const navItems: NavItem[] = [
    { id: "hero", label: "Home" },
    { id: "basics", label: "DB Basics" },
    { id: "chain", label: "The Chain" },
    { id: "crud", label: "CRUD Wheel" },
    { id: "rest", label: "REST APIs" },
    { id: "state", label: "State" },
    { id: "sql-nosql", label: "SQL vs NoSQL" },
    { id: "buckets", label: "Buckets" },
    { id: "recap", label: "Recap Map" },
  ];

  // Track active section on scroll
  useEffect(() => {
    const handleScroll = () => {
      // Show scroll-to-top button
      setShowScrollTop(window.scrollY > 500);

      const scrollPosition = window.scrollY + 200;

      for (const item of navItems) {
        const element = document.getElementById(item.id);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(item.id);
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="bg-slate-950 min-h-screen text-slate-100 selection:bg-cyan-500 selection:text-slate-950 font-sans antialiased">
      
      {/* Sticky Header Navigation */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-900/80 transition-all">
        <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
          
          {/* Logo Brand */}
          <a href="#hero" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 flex items-center justify-center text-slate-950 font-black">
              <Database className="h-4.5 w-4.5" />
            </div>
            <span className="font-display font-bold text-base md:text-lg tracking-tight text-white group-hover:text-cyan-400 transition-colors">
              DataFlow <span className="font-light text-slate-400 text-xs font-mono">Explained</span>
            </span>
          </a>

          {/* Desktop Navigation Link row */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium font-mono transition-all ${
                  activeSection === item.id
                    ? "bg-slate-900 text-cyan-400 border border-slate-800"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Mobile hamburger menu toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white lg:hidden cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>

        </div>

        {/* Mobile dropdown menu drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden px-4 pt-2 pb-6 border-b border-slate-900 bg-slate-950 space-y-1.5 shadow-xl">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-4 py-2.5 rounded-xl text-sm font-medium transition-all font-mono ${
                  activeSection === item.id
                    ? "bg-cyan-500 text-slate-950 font-bold"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                {item.label}
              </a>
            ))}
          </div>
        )}
      </header>

      {/* Main Container Assembly */}
      <main className="relative">
        <HeroSection />
        <DatabaseBasics />
        <InteractionChain />
        <CrudOperations />
        <RestApi />
        <StateManagement />
        <DatabaseComparison />
        <StorageBuckets />
        <DataFlowRecap />
      </main>

      {/* Modern High-Quality Educational Footer */}
      <footer className="py-16 px-4 md:px-8 bg-slate-950 border-t border-slate-900/80 relative overflow-hidden">
        <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-cyan-500/0 via-cyan-500/20 to-cyan-500/0" />
        
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="space-y-3 text-center md:text-left">
            <div className="flex items-center gap-2 justify-center md:justify-start">
              <div className="w-6 h-6 rounded bg-cyan-500 flex items-center justify-center text-slate-950 text-[10px] font-bold">
                <Database className="h-3.5 w-3.5" />
              </div>
              <span className="font-display font-semibold text-sm tracking-wide text-white">
                DataFlow Explained
              </span>
            </div>
            <p className="text-slate-500 text-xs max-w-sm">
              An interactive visual catalog explaining backend architecture and database systems for students and product thinkers.
            </p>
          </div>

          <div className="flex gap-8 text-xs font-mono text-slate-500">
            <a href="#basics" className="hover:text-cyan-400 transition-colors">Basics</a>
            <a href="#chain" className="hover:text-cyan-400 transition-colors">Lifecycle</a>
            <a href="#rest" className="hover:text-cyan-400 transition-colors">APIs</a>
            <a href="#sql-nosql" className="hover:text-cyan-400 transition-colors">SQL vs NoSQL</a>
          </div>

          <div className="text-center md:text-right space-y-1.5 text-[11px] text-slate-600 font-mono">
            <div>© 2026 DataFlow Explained Project.</div>
            <div className="flex items-center gap-1 justify-center md:justify-end text-cyan-500">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>Verified Client Runtime</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Scroll to Top button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 p-2 rounded-full bg-slate-900 border border-slate-800 text-cyan-400 hover:text-white transition-all shadow-lg hover:scale-105 cursor-pointer z-50 animate-fade-in"
          title="Scroll back to top"
        >
          <ArrowUpCircle className="h-6 w-6" />
        </button>
      )}

    </div>
  );
}
