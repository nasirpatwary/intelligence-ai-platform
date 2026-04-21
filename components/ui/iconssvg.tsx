// --- Visual SVG Illustrations (replaces the background images in the screenshot) ---

export const EarthIllustration = () => (
  <svg
    viewBox="0 0 160 140"
    className="w-full h-full"
    xmlns="http://www.w3.org/2000/svg"
  >
    <defs>
      <radialGradient id="earthSphere" cx="40%" cy="35%" r="60%">
        <stop offset="0%" stopColor="#60a5fa" />
        <stop offset="100%" stopColor="#1e3a8a" />
      </radialGradient>
      <filter id="glow">
        <feGaussianBlur stdDeviation="2" result="coloredBlur" />
        <feMerge>
          <feMergeNode in="coloredBlur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>

    {/* Outer atmosphere pulse */}
    <circle cx="80" cy="72" r="48" fill="none" stroke="#3b82f6" strokeWidth="0.5" opacity="0.2">
      <animate attributeName="r" values="48;52;48" dur="4s" repeatCount="indefinite" />
      <animate attributeName="opacity" values="0.2;0.05;0.2" dur="4s" repeatCount="indefinite" />
    </circle>

    {/* Main Planet Body */}
    <circle cx="80" cy="72" r="40" fill="url(#earthSphere)" filter="url(#glow)" />

    {/* Moving Continents / Landmass Clusters */}
    <g opacity="0.4">
      <circle cx="70" cy="60" r="8" fill="#1d4ed8" />
      <circle cx="95" cy="80" r="12" fill="#1d4ed8" />
      <circle cx="85" cy="55" r="5" fill="#1d4ed8" />
      <animateTransform
        attributeName="transform"
        type="translate"
        values="-2,0; 2,0; -2,0"
        dur="10s"
        repeatCount="indefinite"
      />
    </g>

    {/* High-Tech Radar / Scanning Line */}
    <g transform="rotate(-45 80 72)">
      <line x1="80" y1="72" x2="80" y2="22" stroke="#93c5fd" strokeWidth="1" opacity="0.6">
        <animateTransform
          attributeName="transform"
          type="rotate"
          from="0 80 72"
          to="360 80 72"
          dur="5s"
          repeatCount="indefinite"
        />
      </line>
    </g>

    {/* Satellite Orbiting Ring */}
    <ellipse
      cx="80"
      cy="72"
      rx="55"
      ry="20"
      fill="none"
      stroke="#60a5fa"
      strokeWidth="0.5"
      strokeDasharray="5,5"
      transform="rotate(-15 80 72)"
      opacity="0.3"
    />
    
    {/* Satellite Node */}
    <circle r="2" fill="#fff" filter="url(#glow)">
      <animateMotion
        path="M 25,72 A 55,20 -15 1 1 135,72 A 55,20 -15 1 1 25,72"
        dur="6s"
        repeatCount="indefinite"
      />
    </circle>

    {/* Data Signal Points */}
    {[
      [40, 40], [120, 45], [50, 110], [110, 105]
    ].map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r="1" fill="#93c5fd">
        <animate attributeName="opacity" values="0;1;0" dur="2s" begin={`${i * 0.5}s`} repeatCount="indefinite" />
      </circle>
    ))}
  </svg>
);
export const BrainIllustration = () => (
  <svg
    viewBox="0 0 160 140"
    className="w-full h-full"
    xmlns="http://www.w3.org/2000/svg"
  >
    <defs>
      <filter id="skyGlow">
        <feGaussianBlur stdDeviation="1.5" result="blur" />
        <feComposite in="SourceGraphic" in2="blur" operator="over" />
      </filter>
    </defs>

    {/* Background Soft Glow */}
    <circle cx="80" cy="70" r="30" fill="#0ea5e9" opacity="0.1" />

    {/* Neural Pathways (Curved Synapses) */}
    <g fill="none" stroke="#38bdf8" strokeWidth="1" opacity="0.4">
      <path d="M80 70 Q110 30 130 40" />
      <path d="M80 70 Q120 80 110 110" />
      <path d="M80 70 Q80 110 50 110" />
      <path d="M80 70 Q40 80 30 50" />
      <path d="M80 70 Q50 30 70 20" />
    </g>

    {/* Synaptic Firing (Moving Light Dots) */}
    <g filter="url(#skyGlow)">
      {[
        "M80 70 Q110 30 130 40",
        "M80 70 Q120 80 110 110",
        "M80 70 Q80 110 50 110",
        "M80 70 Q40 80 30 50",
        "M80 70 Q50 30 70 20",
      ].map((path, i) => (
        <circle key={i} r="2" fill="#7dd3fc">
          <animateMotion
            path={path}
            dur={`${1.5 + i * 0.2}s`}
            repeatCount="indefinite"
            begin={`${i * 0.4}s`}
          />
          <animate
            attributeName="opacity"
            values="0;1;0"
            dur={`${1.5 + i * 0.2}s`}
            repeatCount="indefinite"
            begin={`${i * 0.4}s`}
          />
        </circle>
      ))}
    </g>

    {/* Central Core (The 'Mind's Eye') */}
    <g filter="url(#skyGlow)">
      <circle cx="80" cy="70" r="6" fill="#0ea5e9">
        <animate
          attributeName="r"
          values="5;7;5"
          dur="3s"
          repeatCount="indefinite"
        />
      </circle>
      <circle cx="80" cy="70" r="12" fill="none" stroke="#7dd3fc" strokeWidth="0.5" opacity="0.3">
        <animate
          attributeName="opacity"
          values="0.3;0.6;0.3"
          dur="3s"
          repeatCount="indefinite"
        />
      </circle>
    </g>

    {/* External Peripheral Nodes */}
    {[
      [130, 40], [110, 110], [50, 110], [30, 50], [70, 20]
    ].map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r="1.5" fill="#38bdf8" opacity="0.6">
        <animate
          attributeName="r"
          values="1.5;2.5;1.5"
          dur="2s"
          begin={`${i * 0.5}s`}
          repeatCount="indefinite"
        />
      </circle>
    ))}
  </svg>
);

export const ChipIllustration = () => (
  <svg
    viewBox="0 0 160 120"
    className="w-full h-full"
    xmlns="http://www.w3.org/2000/svg"
  >
    <defs>
      <filter id="tealGlow">
        <feGaussianBlur stdDeviation="2.5" result="blur" />
        <feComposite in="SourceGraphic" in2="blur" operator="over" />
      </filter>
    </defs>

    {/* Main Chip Base */}
    <rect
      x="50"
      y="40"
      width="60"
      height="60"
      rx="4"
      fill="#042220"
      stroke="#14b8a6"
      strokeWidth="1"
      opacity="0.8"
    />

    {/* Internal Circuitry Grid */}
    <path
      d="M60 40 V100 M70 40 V100 M80 40 V100 M90 40 V100 M100 40 V100 
         M50 50 H110 M50 60 H110 M50 70 H110 M50 80 H110 M50 90 H110"
      stroke="#115e59"
      strokeWidth="0.5"
    />

    {/* Data Flowing Paths */}
    <g stroke="#2dd4bf" strokeWidth="1.5" fill="none" opacity="0.6">
      {/* Horizontal Flow */}
      <path d="M40 70 H120">
        <animate
          attributeName="stroke-dasharray"
          values="0,80; 80,0; 0,80"
          dur="3s"
          repeatCount="indefinite"
        />
      </path>
      {/* Vertical Flow */}
      <path d="M80 30 V110">
        <animate
          attributeName="stroke-dashoffset"
          from="0"
          to="20"
          dur="2s"
          repeatCount="indefinite"
        />
        <animate
          attributeName="stroke-dasharray"
          values="4,10"
          dur="0s"
          fill="freeze"
        />
      </path>
    </g>

    {/* The AI Core (Neural Hub) */}
    <g filter="url(#tealGlow)">
      <rect x="72" y="62" width="16" height="16" rx="2" fill="#2dd4bf">
        <animate
          attributeName="opacity"
          values="0.4;1;0.4"
          dur="2s"
          repeatCount="indefinite"
        />
      </rect>
      {/* Central 'Thinking' Pulse */}
      <circle cx="80" cy="70" r="3" fill="#ccfbf1">
        <animate
          attributeName="r"
          values="2;4;2"
          dur="1s"
          repeatCount="indefinite"
        />
      </circle>
    </g>

    {/* External Connector Pins */}
    {[0, 1, 2, 3, 4].map((i) => (
      <g key={i} stroke="#14b8a6" strokeWidth="1.5" opacity="0.6">
        {/* Left Pins */}
        <line x1="38" y1={50 + i * 10} x2="50" y2={50 + i * 10} />
        {/* Right Pins */}
        <line x1="110" y1={50 + i * 10} x2="122" y2={50 + i * 10} />
        {/* Top Pins */}
        <line x1={60 + i * 10} y1="30" x2={60 + i * 10} y2="40" />
        {/* Bottom Pins */}
        <line x1={60 + i * 10} y1="100" x2={60 + i * 10} y2="110" />
      </g>
    ))}

    {/* Floating Bits (Small squares moving) */}
    <rect width="2" height="2" fill="#2dd4bf">
      <animateMotion
        path="M 115,50 V 90 H 55 V 50 Z"
        dur="5s"
        repeatCount="indefinite"
      />
    </rect>
  </svg>
);

export const NetworkIllustration = () => (
  <svg viewBox="0 0 160 140" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <filter id="yellowGlow">
        <feGaussianBlur stdDeviation="2" result="blur" />
        <feComposite in="SourceGraphic" in2="blur" operator="over" />
      </filter>
    </defs>

    {/* Left Side: Biological 'Orbit' */}
    <circle cx="50" cy="70" r="22" fill="none" stroke="#eab308" strokeWidth="0.5" strokeDasharray="4 4" opacity="0.4">
       <animateTransform attributeName="transform" type="rotate" from="0 50 70" to="360 50 70" dur="10s" repeatCount="indefinite" />
    </circle>
    <circle cx="50" cy="70" r="12" fill="#713f12" opacity="0.3" />

    {/* Right Side: Digital 'Grid' */}
    <rect x="95" y="55" width="30" height="30" fill="none" stroke="#fbbf24" strokeWidth="1" opacity="0.4" />
    <path d="M105 55 V85 M115 55 V85 M95 65 H125 M95 75 H125" stroke="#ca8a04" strokeWidth="0.5" opacity="0.3" />

    {/* Connection Lines with 'Flowing Data' */}
    <path d="M68 70 H92" stroke="#422006" strokeWidth="2" strokeLinecap="round" />
    <path d="M68 70 H92" stroke="#fbbf24" strokeWidth="2" strokeDasharray="4 8" strokeLinecap="round">
      <animate attributeName="stroke-dashoffset" from="12" to="0" dur="1.5s" repeatCount="indefinite" />
    </path>

    {/* The Core: Point of Convergence */}
    <g filter="url(#yellowGlow)">
      <circle cx="80" cy="70" r="5" fill="#fde68a">
        <animate attributeName="r" values="4;6;4" dur="2s" repeatCount="indefinite" />
      </circle>
      <circle cx="80" cy="70" r="10" fill="none" stroke="#fbbf24" strokeWidth="0.5" opacity="0.5">
         <animate attributeName="opacity" values="0.5;0;0.5" dur="2s" repeatCount="indefinite" />
         <animate attributeName="r" values="10;15;10" dur="2s" repeatCount="indefinite" />
      </circle>
    </g>

    {/* Floating Particles */}
    {[
      { x: 40, y: 40, d: "0s" },
      { x: 120, y: 100, d: "0.5s" },
      { x: 130, y: 35, d: "1s" }
    ].map((pt, i) => (
      <circle key={i} cx={pt.x} cy={pt.y} r="1.5" fill="#fbbf24">
        <animate attributeName="opacity" values="0;1;0" dur="3s" begin={pt.d} repeatCount="indefinite" />
        <animate attributeName="translateY" values="0;-10;0" dur="3s" begin={pt.d} repeatCount="indefinite" />
      </circle>
    ))}
  </svg>
);

// First icons for the globe and language selector in the footer, can be used elsewhere as well
export const AnimatedGlobe = () => (
  <div className="w-12 h-12 flex items-center justify-center">
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full text-blue-300"
    >
      <defs>
        <mask id="globeMask">
          <circle cx="12" cy="12" r="10" fill="white" />
        </mask>
      </defs>

      {/* Main Outer Ring */}
      <circle 
        cx="12" 
        cy="12" 
        r="10" 
        stroke="currentColor" 
        strokeWidth="1.5" 
        strokeOpacity="0.3" 
      />

      <g mask="url(#globeMask)">
        {/* Horizontal Latitude Lines */}
        <ellipse cx="12" cy="12" rx="10" ry="4" stroke="currentColor" strokeWidth="1" strokeOpacity="0.4" />
        
        {/* Vertical Longitude Lines (Animated Rotation) */}
        <g>
          <ellipse cx="12" cy="12" rx="3" ry="10" stroke="currentColor" strokeWidth="1">
            <animate 
              attributeName="rx" 
              values="3;10;3;0;3" 
              dur="4s" 
              repeatCount="indefinite" 
            />
          </ellipse>
          <ellipse cx="12" cy="12" rx="7" ry="10" stroke="currentColor" strokeWidth="1" strokeOpacity="0.6">
            <animate 
              attributeName="rx" 
              values="7;0;7;10;7" 
              dur="4s" 
              repeatCount="indefinite" 
            />
          </ellipse>
        </g>
      </g>

      {/* Center Vertical Axis */}
      <line x1="12" y1="2" x2="12" y2="22" stroke="currentColor" strokeWidth="1" strokeOpacity="0.5" />

      {/* Pulsing Satellite Point */}
      <circle cx="18" cy="8" r="1.5" fill="white">
        <animate 
          attributeName="opacity" 
          values="1;0.2;1" 
          dur="2s" 
          repeatCount="indefinite" 
        />
      </circle>
    </svg>
  </div>
);


export const AnimatedBrainIcon = () => (
  <div className="w-12 h-12 flex items-center justify-center">
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full text-sky-200">
      <defs>
        <filter id="skyGlowIcon">
          <feGaussianBlur stdDeviation="1.2" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      
      {/* Central Hub (Consciousness) */}
      <circle cx="12" cy="12" r="3" fill="currentColor" filter="url(#skyGlowIcon)">
        <animate attributeName="r" values="2.5;3.5;2.5" dur="1.5s" repeatCount="indefinite"/>
      </circle>
      
      {/* Neural Pathways (Synapses) */}
      <g stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.6">
        <path d="M12 9 Q12 5 8 4"/>
        <path d="M15 12 Q19 12 20 8"/>
        <path d="M12 15 Q12 19 16 20"/>
        <path d="M9 12 Q5 12 4 16"/>
        <path d="M10 10 Q7 7 4 8"/>
      </g>
      
      {/* Firing Synapses (Dots traveling along pathways) */}
      <g filter="url(#skyGlowIcon)">
        {[
          "M12 9 Q12 5 8 4",
          "M15 12 Q19 12 20 8",
          "M12 15 Q12 19 16 20",
          "M9 12 Q5 12 4 16",
        ].map((path, i) => (
          <circle key={i} r="1.5" fill="#fff">
            <animateMotion path={path} dur={`${1.2 + i*0.2}s`} begin={`${i*0.3}s`} repeatCount="indefinite"/>
            <animate attributeName="opacity" values="0;1;0" dur={`${1.2 + i*0.2}s`} begin={`${i*0.3}s`} repeatCount="indefinite"/>
          </circle>
        ))}
      </g>
    </svg>
  </div>
);

export const AnimatedCpuIcon = () => (
  <div className="w-12 h-12 flex items-center justify-center">
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full text-teal-200">
      <defs>
        <filter id="tealGlowIcon">
          <feGaussianBlur stdDeviation="1.5" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>

      {/* Main Processor Base */}
      <rect x="5" y="5" width="14" height="14" rx="2" fill="#042220" stroke="currentColor" strokeWidth="1" opacity="0.8"/>
      
      {/* Internal Active Core (Glowing Thinking State) */}
      <rect x="9" y="9" width="6" height="6" rx="1" fill="currentColor" filter="url(#tealGlowIcon)">
        <animate attributeName="opacity" values="0.4;1;0.4" dur="2s" repeatCount="indefinite"/>
      </rect>

      {/* External Pins with active 'data current' flow */}
      <g stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.6">
        {[0, 1, 2, 3].map(i => (
          <g key={i}>
            {/* Left/Right Pins */}
            <line x1="2" y1={8+i*3} x2="5" y2={8+i*3}/>
            <line x1="19" y1={8+i*3} x2="22" y2={8+i*3}/>
            {/* Top/Bottom Pins */}
            <line x1={8+i*3} y1="2" x2={8+i*3} y2="5"/>
            <line x1={8+i*3} y1="19" x2={8+i*3} y2="22"/>
          </g>
        ))}
      </g>

      {/* Travelling Data Bit (White point on internal circuit) */}
      <rect width="1.5" height="1.5" fill="#fff" opacity="0.9">
        <animateMotion path="M 17,7 V 17 H 7 V 7 Z" dur="4s" repeatCount="indefinite"/>
      </rect>
    </svg>
  </div>
);

export const AnimatedEnergyIcon = () => (
  <div className="w-12 h-12 flex items-center justify-center">
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full text-yellow-200">
      <defs>
        <filter id="yellowGlowIcon">
          <feGaussianBlur stdDeviation="1.5" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>

      {/* Background Energy Field (Organic expansion) */}
      <ellipse cx="12" cy="12" rx="10" ry="10" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="3 6" opacity="0.2">
        <animate attributeName="rx" values="10;11;10" dur="3s" repeatCount="indefinite"/>
        <animate attributeName="ry" values="10;9;10" dur="3s" repeatCount="indefinite"/>
      </ellipse>

      {/* Central Spark/Nucleus (The developing spark) */}
      <circle cx="12" cy="12" r="2.5" fill="#fff" filter="url(#yellowGlowIcon)">
        <animate attributeName="r" values="2;3.5;2" dur="1s" repeatCount="indefinite"/>
      </circle>

      {/* Pulsing Energy Rings */}
      <circle cx="12" cy="12" r="5" fill="none" stroke="currentColor" strokeWidth="1" opacity="0.5">
        <animate attributeName="opacity" values="0.5;0;0.5" dur="2s" repeatCount="indefinite"/>
        <animate attributeName="r" values="5;10;5" dur="2s" repeatCount="indefinite"/>
      </circle>
      
      {/* The Lightning Symbol (Re-imagined as a dynamic pulse) */}
      <path d="M11 2 V10 L7 11 L13 22 V14 L17 13 Z" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" filter="url(#yellowGlowIcon)">
          <animate attributeName="opacity" values="1;0.5;1" dur="2s" repeatCount="indefinite" />
      </path>

    </svg>
  </div>
);