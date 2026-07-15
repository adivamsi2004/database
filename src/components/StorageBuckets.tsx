import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { HardDrive, CloudLightning, Image, Film, FileText, Music, Check, ArrowDown } from "lucide-react";

interface StorageFile {
  name: string;
  type: "image" | "video" | "pdf" | "audio";
  size: string;
  url: string;
}

export default function StorageBuckets() {
  const [bucketFiles, setBucketFiles] = useState<StorageFile[]>([
    { name: "profile_avatar.png", type: "image", size: "1.4 MB", url: "https://storage.cloud.io/bkt/profile_avatar.png" },
    { name: "terms_of_service.pdf", type: "pdf", size: "0.8 MB", url: "https://storage.cloud.io/bkt/terms_of_service.pdf" }
  ]);
  const [droppingFile, setDroppingFile] = useState<StorageFile | null>(null);

  const filePool: StorageFile[] = [
    { name: "vacation_photo.jpg", type: "image", size: "3.4 MB", url: "https://storage.cloud.io/bkt/vacation_photo.jpg" },
    { name: "onboarding_video.mp4", type: "video", size: "28.5 MB", url: "https://storage.cloud.io/bkt/onboarding_video.mp4" },
    { name: "monthly_receipts.pdf", type: "pdf", size: "1.1 MB", url: "https://storage.cloud.io/bkt/monthly_receipts.pdf" },
    { name: "theme_song.mp3", type: "audio", size: "6.2 MB", url: "https://storage.cloud.io/bkt/theme_song.mp3" }
  ];

  const handleUploadClick = (file: StorageFile) => {
    if (droppingFile) return; // wait till finished

    // Check if file already added
    if (bucketFiles.some((f) => f.name === file.name)) return;

    // Trigger animation
    setDroppingFile(file);

    setTimeout(() => {
      // Add to inventory
      setBucketFiles((prev) => [file, ...prev]);
      setDroppingFile(null);
    }, 1100);
  };

  const getFileIcon = (type: "image" | "video" | "pdf" | "audio") => {
    switch (type) {
      case "image": return <Image className="h-4 w-4 text-emerald-400" />;
      case "video": return <Film className="h-4 w-4 text-blue-400" />;
      case "pdf": return <FileText className="h-4 w-4 text-amber-400" />;
      case "audio": return <Music className="h-4 w-4 text-purple-400" />;
    }
  };

  return (
    <section id="buckets" className="py-20 px-4 md:px-8 bg-slate-900 border-t border-slate-800">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
          
          {/* LEFT: Concept & Analogy */}
          <div className="lg:col-span-2">
            <div className="sticky top-28 space-y-6">
              <span className="font-mono text-xs text-amber-400 font-semibold uppercase tracking-wider">
                Concept #7
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-white font-display">
                Storage Buckets
              </h2>
              
              <p className="text-slate-400 leading-relaxed text-sm md:text-base">
                Databases are optimized for small text rows, like names and emails. But what about massive raw files, like photos, videos, or PDFs? For those, we use <strong>Object Storage Buckets</strong>.
              </p>

              {/* Analogy Box */}
              <div className="p-5 rounded-xl bg-slate-950 border border-slate-800 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-3 text-amber-500/20">
                  <HardDrive className="h-12 w-12" />
                </div>
                <h4 className="text-sm font-semibold text-amber-400 font-display uppercase tracking-wider mb-2 flex items-center gap-2">
                  <HardDrive className="h-4 w-4" />
                  Real-Life Analogy
                </h4>
                <p className="text-slate-300 text-sm leading-relaxed">
                  Think of a storage bucket as a **gargantuan rented Self-Storage Unit**. You don't try to fit your furniture, photo albums, and camping gear into a structured spreadsheet. You simply throw them inside labeled storage boxes. When you need them, you pull the exact box directly out of the unit.
                </p>
              </div>

              {/* Tech highlights */}
              <div className="p-4 bg-slate-950/40 rounded-xl border border-slate-800/40 text-xs text-slate-400 space-y-2">
                <div className="font-semibold text-slate-300">Why split Databases and Storage?</div>
                <p className="leading-relaxed">
                  Databases are super fast because they only read text. Keeping heavy media assets on separate storage buckets keeps your DB lightning-fast and generates unique public URLs for assets.
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT: Drop Playground Sandbox */}
          <div className="lg:col-span-3 bg-slate-950 rounded-2xl border border-slate-800/80 p-6 md:p-8 shadow-2xl relative overflow-hidden flex flex-col justify-between min-h-[500px]">
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-amber-400 to-yellow-500" />

            <div className="space-y-6">
              {/* Uploader panel */}
              <div>
                <h4 className="text-xs font-mono uppercase tracking-widest text-slate-500 mb-3">
                  STATION A: PREPARE FILES
                </h4>
                <div className="grid grid-cols-2 gap-2">
                  {filePool.map((file) => {
                    const isAdded = bucketFiles.some((f) => f.name === file.name);
                    return (
                      <button
                        key={file.name}
                        onClick={() => handleUploadClick(file)}
                        disabled={isAdded || !!droppingFile}
                        className={`p-3 rounded-xl border text-left cursor-pointer transition-all flex flex-col justify-between h-[82px] relative ${
                          isAdded
                            ? "bg-slate-900/50 border-slate-900 text-slate-600"
                            : "bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700 hover:scale-[1.01]"
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          {getFileIcon(file.type)}
                          <span className={`text-[10px] font-mono truncate font-semibold ${isAdded ? "line-through text-slate-600" : "text-slate-200"}`}>
                            {file.name}
                          </span>
                        </div>
                        
                        <div className="flex justify-between items-center w-full mt-2">
                          <span className="text-[9px] font-mono text-slate-500">{file.size}</span>
                          {isAdded ? (
                            <span className="text-[9px] text-emerald-400 font-mono font-bold flex items-center gap-0.5">
                              <Check className="h-2.5 w-2.5" /> IN_BUCKET
                            </span>
                          ) : (
                            <span className="text-[9px] text-amber-400 font-mono font-semibold flex items-center gap-0.5 group">
                              UPLOAD <ArrowDown className="h-2.5 w-2.5 animate-bounce" />
                            </span>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Gravity bucket drop arena */}
              <div className="relative border border-slate-900 bg-slate-950 rounded-xl h-[160px] flex flex-col justify-end items-center pb-4 overflow-hidden">
                <span className="absolute top-2 left-3 font-mono text-[9px] text-slate-600 uppercase">
                  Bucket Physics Sandbox
                </span>

                {/* Animated Dropping Block */}
                <AnimatePresence>
                  {droppingFile && (
                    <motion.div
                      initial={{ y: -120, opacity: 0, scale: 0.8 }}
                      animate={{ y: 0, opacity: 1, scale: 1 }}
                      exit={{ scale: 1.15, opacity: 0, filter: "blur(2px)" }}
                      transition={{
                        type: "spring",
                        damping: 15,
                        stiffness: 110,
                        duration: 1
                      }}
                      className="absolute top-[20px] p-2 bg-slate-900 border border-amber-500/40 rounded-xl flex items-center gap-2 shadow-lg z-20"
                    >
                      {getFileIcon(droppingFile.type)}
                      <span className="text-xs font-mono text-white">{droppingFile.name}</span>
                      <span className="text-[9px] text-slate-500 font-mono">({droppingFile.size})</span>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* The bucket graphics */}
                <div className="relative w-44 h-24 border-2 border-t-0 border-amber-500/60 rounded-b-3xl bg-amber-500/5 flex flex-col items-center justify-center shadow-[0_4px_30px_rgba(245,158,11,0.05)]">
                  {/* Glowing core representing storage size */}
                  <motion.div
                    animate={droppingFile ? { scale: [1, 1.2, 1] } : { scale: 1 }}
                    className="absolute bottom-3 w-10 h-10 bg-amber-500/20 rounded-full blur-xl pointer-events-none"
                  />
                  <CloudLightning className={`h-8 w-8 transition-colors ${droppingFile ? "text-amber-400 animate-bounce" : "text-slate-600"}`} />
                  <span className="text-[10px] font-mono text-amber-500 font-bold uppercase tracking-wider mt-1">
                    CLOUD_BUCKET
                  </span>
                </div>
              </div>
            </div>

            {/* Dynamic assets URL manager */}
            <div className="mt-4 space-y-2">
              <h4 className="text-[10px] font-mono text-slate-500 uppercase tracking-widest border-b border-slate-900 pb-1">
                PUBLIC BUCKET FILE CDN LINKS:
              </h4>
              <div className="space-y-1.5 max-h-[120px] overflow-y-auto">
                {bucketFiles.map((f) => (
                  <div key={f.name} className="p-2 bg-slate-900/60 border border-slate-800/60 rounded-lg flex items-center justify-between text-xs font-mono text-slate-300">
                    <span className="truncate">{f.name}</span>
                    <a
                      href="#"
                      onClick={(e) => { e.preventDefault(); alert(`Simulating file fetch:\nFetching asset from: ${f.url}`); }}
                      className="text-[10px] text-amber-400 hover:underline shrink-0 pl-2"
                    >
                      GET_CDN_URL
                    </a>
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
