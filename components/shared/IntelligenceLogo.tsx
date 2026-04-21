"use client";
import { motion } from "framer-motion";
import Link from "next/link";

const IntelligenceLogo = () => {
  return (
    // Added 'min-w-0' to allow the flex child to shrink below its content size
    // Added 'max-w-full' to prevent the entire logo from pushing the navbar out
    <Link href="/" className="flex items-center gap-3 group cursor-pointer min-w-0 max-w-fit">
      
      {/* Icon: Fixed size ensures it never shrinks */}
      <div className="relative size-10 shrink-0">
        <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
          <defs>
            <radialGradient id="neuralGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#60A5FA" stopOpacity="1" />
              <stop offset="100%" stopColor="#1E40AF" stopOpacity="0.2" />
            </radialGradient>
            <linearGradient id="strokeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#3B82F6" />
              <stop offset="100%" stopColor="#93C5FD" />
            </linearGradient>
          </defs>

          <motion.circle
            cx="50" cy="50" r="25"
            fill="url(#neuralGlow)"
            animate={{ scale: [1, 1.4, 1], opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 4, repeat: Infinity }}
          />

          <motion.circle
            cx="50" cy="50" r="45"
            fill="none"
            stroke="url(#strokeGrad)"
            strokeWidth="0.5"
            strokeDasharray="4 8"
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          />

          <motion.path
            d="M 50,15 A 35,35 0 0,1 85,50 A 35,35 0 0,1 50,85 A 35,35 0 0,1 15,50 A 35,35 0 0,1 50,15"
            fill="none"
            stroke="#3B82F6"
            strokeWidth="2"
            strokeLinecap="round"
            initial={{ pathLength: 0.1, rotate: 0 }}
            animate={{ pathLength: [0.1, 0.4, 0.1], rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          />

          {[0, 120, 240].map((angle, i) => (
            <motion.circle
              key={i}
              r="2.5"
              fill="#FFF"
              animate={{
                cx: 50 + 35 * Math.cos(((angle + 360) * Math.PI) / 180),
                cy: 50 + 35 * Math.sin(((angle + 360) * Math.PI) / 180),
                opacity: [0, 1, 0],
                scale: [0.5, 1.5, 0.5]
              }}
              transition={{
                cx: { duration: 8, repeat: Infinity, ease: "linear" },
                cy: { duration: 8, repeat: Infinity, ease: "linear" },
                opacity: { duration: 2, repeat: Infinity, delay: i * 0.5 },
              }}
            />
          ))}
          <circle cx="50" cy="50" r="6" fill="#FFF" />
        </svg>
      </div>

      {/* Text Container: Truncates properly on narrow screens */}
      {/* 'hidden sm:block' is a good idea if the screen gets too small for any text */}
      <div className="flex flex-col min-w-0">
        <span className="text-sm font-bold text-white leading-tight truncate">
          NEURALIS
        </span>
        <span className="text-[10px] uppercase tracking-[0.2em] text-blue-400/80 font-bold truncate">
          Core Engine
        </span>
      </div>
    </Link>
  );
};

export default IntelligenceLogo;