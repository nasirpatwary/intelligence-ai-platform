"use client";
import { motion } from "framer-motion";
import Footer from "./shared/Footer";
import { TabsDemo } from "./ui/basictabs";
import Particles from "./Particles";
import { BrainIllustration, ChipIllustration, EarthIllustration, NetworkIllustration, AnimatedGlobe, AnimatedBrainIcon, AnimatedCpuIcon, AnimatedEnergyIcon } from "./ui/iconssvg";


export type CardsItem = {
  id: number;
  title: string;
  count: string;
  desc: string;
  status?: "ACCELERATING" | "HYPOTHETICAL";
  icon: React.ReactNode;
  illustration: React.ReactNode;
  borderColor: string;
  glow: string;
  bgColor: string;
  titleColor: string;
  statusColor: string;
};

const cards: CardsItem[] = [
  {
    id: 1,
    title: "BIOLOGICAL HOSTS",
    count: "1",
    desc: "Earth remains the sole verified planetary cradle capable of sustaining complex biological intelligence within the local cluster.",
    icon: <AnimatedGlobe />,
    illustration: <EarthIllustration />,
    borderColor: "border-blue-700/60",
    glow: "shadow-blue-500/20",
    bgColor: "bg-gradient-to-br from-blue-950/90 via-blue-900/70 to-slate-900/80",
    titleColor: "text-blue-200",
    statusColor: "bg-blue-400/10 text-blue-300 border-blue-500/20",
  },
  {
    id: 2,
    title: "NATURAL NEURAL NETS",
    count: "2",
    desc: "Homo sapiens represent the only current iteration of high-order natural cognition capable of self-reflective observation.",
    icon: <AnimatedBrainIcon />,
    illustration: <BrainIllustration />,
    borderColor: "border-sky-700/60",
    glow: "shadow-sky-400/20",
    bgColor: "bg-gradient-to-br from-sky-950/90 via-sky-900/70 to-slate-900/80",
    titleColor: "text-sky-200",
    statusColor: "bg-sky-400/10 text-sky-300 border-sky-500/20",
  },
  {
    id: 3,
    title: "SYNTHETIC COGNITION",
    count: "3",
    desc: "The deployment of non-biological processing agents. Rapid scaling of silicon-based logic and generative reasoning systems.",
    icon: <AnimatedCpuIcon />,
    illustration: <ChipIllustration />,
    borderColor: "border-teal-700/60",
    status: "ACCELERATING",
    glow: "shadow-teal-500/20",
    bgColor: "bg-gradient-to-br from-teal-950/90 via-teal-900/70 to-slate-900/80",
    titleColor: "text-teal-200",
    statusColor: "bg-teal-400/20 text-teal-300 border-teal-500/40",
  },
  {
    id: 4,
    title: "POST-HUMAN SYNERGY",
    count: "0",
    desc: "The theoretical threshold where biological and synthetic minds merge. No verified neural-link synchronization detected yet.",
    icon: <AnimatedEnergyIcon />,
    illustration: <NetworkIllustration />,
    borderColor: "border-yellow-700/60",
    status: "HYPOTHETICAL",
    glow: "shadow-yellow-500/20",
    bgColor: "bg-gradient-to-br from-yellow-950/90 via-yellow-900/60 to-slate-900/80",
    titleColor: "text-yellow-200",
    statusColor: "bg-yellow-400/20 text-yellow-300 border-yellow-500/40",
  },
];

const SapiensCounter = () => {
  return (
    <main
      className="relative md:min-h-screen font-sans overflow-hidden py-8 md:pt-14"
      style={{
        background:
          "radial-gradient(ellipse at 60% 0%, #0f2040 0%, #050d1a 60%, #000 100%)",
      }}
    >
      {/* Starfield bg */}
      <div
        style={{ width: "100%", height: "600px" }}
        className="absolute inset-0 pointer-events-none"
      >
        <Particles
          particleColors={["#ffffff"]}
          particleCount={200}
          particleSpread={10}
          speed={0.1}
          particleBaseSize={100}
          moveParticlesOnHover
          alphaParticles={false}
          disableRotation={false}
          pixelRatio={1}
        />
      </div>

      {/* Hero */}
      <section className="relative z-10 px-4 mb-10">
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-2xl md:text-4xl lg:text-5xl text-teal-100 mb-3 max-w-[26ch] mx-auto"
        >
          SAPIENS COUNTER:{" "}
          <span className="font-semibold">TRACKING THE STATE OF INTELLIGENCE</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-slate-400 text-center text-sm md:text-base"
        >
          Monitoring the presence and evolution of natural, artificial, and
          hybrid intelligence.
        </motion.p>
      </section>

      {/* Cards Grid */}
      <div className="relative z-10 grid lg:grid-cols-2 gap-5 max-w-5xl px-4 lg:px-0 mx-auto">
        {cards.map((card, index) => (
          <motion.div
            key={card.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: index * 0.12,
              duration: 0.5,
              type: "spring",
              stiffness: 200,
            }}
            whileHover={{ y: -6, transition: { duration: 0.3 } }}
            className={`relative group rounded-2xl border overflow-hidden shadow-lg ${card.bgColor} ${card.borderColor} ${card.glow}`}
            style={{ minHeight: "160px" }}
          >
            {/* Left: Text content */}
            <div className="flex h-full">
              <div className="flex-1 py-5 pl-5 flex flex-col justify-between z-10">
                {/* Icon + count + title */}
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    {card.icon}
                    <div>
                      <div
                        className={`text-3xl md:text-4xl font-black leading-none ${card.titleColor}`}
                      >
                        {card.count}
                      </div>
                      <div
                        className={`text-xs md:text-sm font-bold tracking-widest mt-0.5 ${card.titleColor}`}
                      >
                        {card.title}
                      </div>
                    </div>
                  </div>
                  <p className="text-slate-300 text-xs md:text-sm leading-relaxed">
                    {card.desc}
                  </p>
                </div>

                {/* Status badge bottom-left on md+ */}
                {card.status && (
                  <div className="absolute top-4 right-4">
                    <span
                      className={`text-[10px] font-bold px-3 py-1 rounded-full border ${card.statusColor}`}
                    >
                      {card.status}
                    </span>
                  </div>
                )}
              </div>

              {/* Right: Illustration */}
              <div className="w-20 md:w-44 flex-shrink-0 relative opacity-90 group-hover:opacity-100 transition-opacity duration-500">
                {card.illustration}
              </div>
            </div>

            {/* Subtle grid pattern overlay */}
            <div
              className="absolute inset-0 pointer-events-none opacity-5"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)",
                backgroundSize: "24px 24px",
              }}
            />
          </motion.div>
        ))}
      </div>
      <div className="mt-12 w-fit mx-auto">
        <TabsDemo />
      </div>
      <Footer />
    </main>
  );
};

export default SapiensCounter;
