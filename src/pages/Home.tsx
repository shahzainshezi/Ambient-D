import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useRef, useState, useCallback } from "react";
import {
  Activity, Bot, Terminal, Cpu, ShieldAlert, BrainCircuit, ArrowRight, ArrowUpRight, CheckCircle2,
  Box, Globe, Code2, Wifi, RefreshCw,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

/* ─── Particle Canvas ─────────────────────────────────────────── */
function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let animId: number;
    const particles: { x: number; y: number; vx: number; vy: number; r: number; alpha: number; color: string }[] = [];
    const colors = ["#00ff41", "#ffffff", "#8892a4", "#cc000066"];
    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    resize();
    window.addEventListener("resize", resize);
    for (let i = 0; i < 120; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        r: Math.random() * 1.5 + 0.3,
        alpha: Math.random() * 0.6 + 0.1,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color.startsWith("#00ff") ? `rgba(0,255,65,${p.alpha})` : `rgba(255,255,255,${p.alpha * 0.3})`;
        ctx.fill();
      });
      // Draw connecting lines
      particles.forEach((a, i) => {
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = a.x - b.x; const dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(0,255,65,${0.04 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      });
      animId = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(animId); window.removeEventListener("resize", resize); };
  }, []);
  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none z-0 opacity-70" />;
}

/* ─── Mouse Spotlight ──────────────────────────────────────────── */
function MouseSpotlight() {
  const [pos, setPos] = useState({ x: -999, y: -999 });
  useEffect(() => {
    const handler = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", handler);
    return () => window.removeEventListener("mousemove", handler);
  }, []);
  return (
    <div
      className="pointer-events-none fixed inset-0 z-30 transition-opacity duration-300"
      style={{
        background: `radial-gradient(600px circle at ${pos.x}px ${pos.y}px, rgba(0,255,65,0.04), transparent 40%)`,
      }}
    />
  );
}

/* ─── 3D Tilt Card ─────────────────────────────────────────────── */
function TiltCard({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0); const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), { stiffness: 200, damping: 30 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), { stiffness: 200, damping: 30 });
  const handleMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  }, [x, y]);
  const handleLeave = useCallback(() => { x.set(0); y.set(0); }, [x, y]);
  return (
    <motion.div
      ref={ref} onMouseMove={handleMove} onMouseLeave={handleLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d", perspective: 1000 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ─── Marquee ──────────────────────────────────────────────────── */
function Marquee() {
  const items = [
    "Autonomous Infrastructure", "AI-Native Operations", "Predictive Intelligence",
    "Post-MSP Era", "Respectfully Rebellious", "Zero Human Dependency",
    "Autonomous Infrastructure", "AI-Native Operations", "Predictive Intelligence",
    "Post-MSP Era", "Respectfully Rebellious", "Zero Human Dependency",
  ];
  return (
    <div className="relative w-full overflow-hidden py-6 border-y border-white/[0.06] bg-[#030303]">
      <div className="flex gap-0">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="flex shrink-0 gap-0"
        >
          {items.map((item, i) => (
            <span key={i} className="flex items-center gap-6 px-8 text-[11px] font-semibold tracking-[0.3em] uppercase text-white/25 whitespace-nowrap">
              <span className="w-1 h-1 rounded-full bg-[#00ff41]" />
              {item}
            </span>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

function SplitReveal({ text, className, delay = 0 }: { text: string; className?: string; delay?: number }) {
  const words = text.split(" ");
  return (
    <span className={className}>
      {words.map((word, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 60, filter: "blur(12px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.8, delay: delay + i * 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="inline-block mr-[0.16em] last:mr-0"
        >
          {word}
        </motion.span>
      ))}
    </span>
  );
}

/* ─── Stat Value Counter/Scrambler ─────────────────────────────── */
function StatValue({ value }: { value: string }) {
  const [displayValue, setDisplayValue] = useState("0");
  const [inView, setInView] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView) return;

    // Normalizing characters like multiplication sign '×' to standard 'x'
    const normalizedValue = value.replace("×", "x");
    const numMatch = normalizedValue.match(/^(.*?)([0-9.]+)(.*)$/);
    
    if (!numMatch) {
      // Scramble text animation for text values like "Zero"
      const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ#@$%&*";
      let iterations = 0;
      const interval = setInterval(() => {
        setDisplayValue(
          value
            .split("")
            .map((char, index) => {
              if (char === " ") return " ";
              if (index < iterations) return value[index];
              return chars[Math.floor(Math.random() * chars.length)];
            })
            .join("")
        );
        if (iterations >= value.length) {
          clearInterval(interval);
        }
        iterations += 1 / 3;
      }, 40);
      return () => clearInterval(interval);
    }

    const prefix = numMatch[1];
    const targetNum = parseFloat(numMatch[2]);
    const suffix = numMatch[3];
    const isDecimal = numMatch[2].includes(".");

    let start = 0;
    const duration = 1200;
    const startTime = performance.now();
    let animId: number;

    const update = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeProgress = progress * (2 - progress); // Ease Out Quad
      const current = start + easeProgress * targetNum;
      const formatted = isDecimal ? current.toFixed(1) : Math.floor(current).toString();
      setDisplayValue(`${prefix}${formatted}${suffix}`);
      if (progress < 1) {
        animId = requestAnimationFrame(update);
      }
    };

    animId = requestAnimationFrame(update);
    return () => cancelAnimationFrame(animId);
  }, [value, inView]);

  return <span ref={ref}>{displayValue}</span>;
}

/* ─── Animated Number ──────────────────────────────────────────── */
function AnimatedStat({ value, label }: { value: string; label: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="group relative flex flex-col items-center justify-center gap-2 p-8 min-h-[150px] border border-white/[0.06] bg-black hover:bg-white/[0.01] transition-all duration-500 overflow-hidden cursor-pointer"
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = "rgba(0, 255, 65, 0.2)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = "rgba(255, 255, 255, 0.06)";
      }}
    >
      {/* Glow background behind text */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none bg-[radial-gradient(circle_at_center,rgba(0,255,65,0.06)_0%,transparent_70%)]" />

      {/* Cyberpunk matrix grid overlay */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-[0.03] transition-opacity duration-500 pointer-events-none bg-[linear-gradient(45deg,#00ff41_25%,transparent_25%,transparent_50%,#00ff41_50%,#00ff41_75%,transparent_75%,transparent)] bg-[size:8px_8px]" />

      {/* Tech Corner brackets */}
      <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-transparent group-hover:border-[#00ff41] transition-all duration-300" />
      <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-transparent group-hover:border-[#00ff41] transition-all duration-300" />
      <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-transparent group-hover:border-[#00ff41] transition-all duration-300" />
      <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-transparent group-hover:border-[#00ff41] transition-all duration-300" />

      {/* Main value display */}
      <span className="text-4xl md:text-5xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white to-white/40 group-hover:from-[#00ff41] group-hover:to-white transition-all duration-500 relative z-10">
        <StatValue value={value} />
      </span>

      {/* Label with active indicator */}
      <div className="flex items-center gap-1.5 justify-center relative z-10">
        <span className="w-1 h-1 rounded-full bg-white/20 group-hover:bg-[#00ff41] group-hover:shadow-[0_0_8px_#00ff41] transition-all duration-300" />
        <span className="text-[10px] tracking-[0.3em] uppercase text-white/40 font-semibold group-hover:text-white/80 transition-colors duration-300">
          {label}
        </span>
      </div>
    </motion.div>
  );
}

/* ─── FadeUp ───────────────────────────────────────────────────── */
function FadeUp({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ─── Hero Vertical Loop ───────────────────────────────────────── */
function HeroVerticalLoop() {
  const col1Cards = [
    {
      title: "SYS_HEALTH",
      tag: "ACTIVE",
      tagColor: "bg-[#00ff41]/10 text-[#00ff41] border-[#00ff41]/20",
      content: (
        <div className="font-mono text-[10px] text-white/50 space-y-1">
          <p className="text-[#00ff41]">&gt; system.status: optimal</p>
          <p>&gt; active_threads: 254/254</p>
          <p>&gt; load_average: 0.12, 0.08, 0.02</p>
          <p>&gt; network_latency: 0.8ms</p>
        </div>
      ),
    },
    {
      title: "SECURITY_FIREWALL",
      tag: "SECURE",
      tagColor: "bg-white/10 text-white border-white/20",
      content: (
        <div className="font-mono text-[10px] text-white/50 space-y-1">
          <p className="text-[#00ff41]">&gt; intrusion_prevented: 14</p>
          <p>&gt; ports_shielded: 65,535</p>
          <p>&gt; ipfs_cluster: authenticated</p>
          <p>&gt; crypt_engine: aes-256-gcm</p>
        </div>
      ),
    },
    {
      title: "AUTOPILOT_ENGINE",
      tag: "RUNNING",
      tagColor: "bg-[#00ff41]/10 text-[#00ff41] border-[#00ff41]/20",
      content: (
        <div className="font-mono text-[10px] text-white/50 space-y-1">
          <p className="text-[#00ff41]">&gt; auto_remediation: enabled</p>
          <p>&gt; self_heal_loops: 8,421</p>
          <p>&gt; database_tune: complete</p>
          <p>&gt; shadow_nodes: standby</p>
        </div>
      ),
    },
    {
      title: "CORE_TEMPERATURE",
      tag: "COOL",
      tagColor: "bg-white/10 text-white border-white/20",
      content: (
        <div className="font-mono text-[10px] text-white/50 space-y-1">
          <p>&gt; core_temp: 34.2 C</p>
          <p>&gt; cooling_fan_rpm: 1200</p>
          <p className="text-[#00ff41]">&gt; efficiency_ratio: 99.8%</p>
        </div>
      ),
    }
  ];

  const col2Cards = [
    {
      title: "LOG_STREAM",
      tag: "STREAM",
      tagColor: "bg-white/10 text-white border-white/20",
      content: (
        <div className="font-mono text-[10px] text-white/40 space-y-1">
          <p className="text-white/60">[09:52:11] DB_CLEANUP_SUCCESS</p>
          <p className="text-[#00ff41]">[09:53:02] AI_HEAL_TRIGGER_01</p>
          <p className="text-white/60">[09:54:15] NET_SHIELD_UP</p>
          <p className="text-white/60">[09:55:00] AUTOPILOT_STANDBY</p>
        </div>
      ),
    },
    {
      title: "THREAT_MATRIX",
      tag: "ZERO_THREATS",
      tagColor: "bg-[#cc0000]/10 text-[#cc0000] border-[#cc0000]/20",
      content: (
        <div className="font-mono text-[10px] text-[#cc0000]/70 space-y-1">
          <p>&gt; scanning IP subnets...</p>
          <p>&gt; rogue_ports: none detected</p>
          <p className="text-[#00ff41]">&gt; honey_pots: active [12]</p>
        </div>
      ),
    },
    {
      title: "INTELLIGENCE_LAYER",
      tag: "SYNCED",
      tagColor: "bg-[#00ff41]/10 text-[#00ff41] border-[#00ff41]/20",
      content: (
        <div className="font-mono text-[10px] text-white/50 space-y-1">
          <p>&gt; knowledge_graphs: 142</p>
          <p>&gt; neural_latency: 0.12ms</p>
          <p className="text-[#00ff41]">&gt; cognitive_sync: active</p>
        </div>
      ),
    },
    {
      title: "BANDWIDTH_USAGE",
      tag: "UNLIMITED",
      tagColor: "bg-white/10 text-white border-white/20",
      content: (
        <div className="font-mono text-[10px] text-white/50 space-y-1">
          <p>&gt; throughput: 85.4 Gbps</p>
          <p>&gt; latency_average: 1.1ms</p>
          <p className="text-[#00ff41]">&gt; channel_load: optimal</p>
        </div>
      ),
    }
  ];

  return (
    <div className="grid grid-cols-2 gap-4 h-full w-full relative overflow-hidden select-none pointer-events-none">
      {/* Top and Bottom Fades to blend into background */}
      <div className="absolute top-0 left-0 right-0 h-28 bg-gradient-to-b from-black to-transparent z-10" />
      <div className="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-black to-transparent z-10" />

      {/* Column 1 (Scrolls UP) */}
      <div className="relative h-full flex flex-col justify-start">
        <motion.div
          animate={{ y: ["0%", "-50%"] }}
          transition={{
            duration: 18,
            ease: "linear",
            repeat: Infinity,
          }}
          className="flex flex-col gap-4 pb-4"
        >
          {[...col1Cards, ...col1Cards].map((card, idx) => (
            <div
              key={idx}
              className={`p-5 border rounded-sm flex flex-col justify-between min-h-[170px] bg-[#030303]/90 backdrop-blur-xs transition-all duration-300 ${
                card.tagColor.includes('#00ff41') 
                  ? 'border-[#00ff41]/25 shadow-[0_0_12px_rgba(0,255,65,0.03)]' 
                  : card.tagColor.includes('#cc0000') 
                    ? 'border-[#cc0000]/25 shadow-[0_0_12px_rgba(204,0,0,0.03)]' 
                    : 'border-white/15'
              }`}
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-3">
                <span className="font-mono text-[9px] font-bold text-white/50 tracking-wider">{card.title}</span>
                <span className={`px-1.5 py-0.5 rounded-sm border font-mono text-[7px] font-semibold tracking-widest ${card.tagColor}`}>
                  {card.tag}
                </span>
              </div>
              <div className="flex-1 flex flex-col justify-center">
                {card.content}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Column 2 (Scrolls DOWN) */}
      <div className="relative h-full flex flex-col justify-start">
        <motion.div
          animate={{ y: ["-50%", "0%"] }}
          transition={{
            duration: 20,
            ease: "linear",
            repeat: Infinity,
          }}
          className="flex flex-col gap-4 pb-4"
        >
          {[...col2Cards, ...col2Cards].map((card, idx) => (
            <div
              key={idx}
              className={`p-5 border rounded-sm flex flex-col justify-between min-h-[170px] bg-[#030303]/90 backdrop-blur-xs transition-all duration-300 ${
                card.tagColor.includes('#00ff41') 
                  ? 'border-[#00ff41]/25 shadow-[0_0_12px_rgba(0,255,65,0.03)]' 
                  : card.tagColor.includes('#cc0000') 
                    ? 'border-[#cc0000]/25 shadow-[0_0_12px_rgba(204,0,0,0.03)]' 
                    : 'border-white/15'
              }`}
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-3">
                <span className="font-mono text-[9px] font-bold text-white/50 tracking-wider">{card.title}</span>
                <span className={`px-1.5 py-0.5 rounded-sm border font-mono text-[7px] font-semibold tracking-widest ${card.tagColor}`}>
                  {card.tag}
                </span>
              </div>
              <div className="flex-1 flex flex-col justify-center">
                {card.content}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

/* ─── Final Transmission Section ──────────────────────────────── */
function FinalTransmission() {
  const [logs, setLogs] = useState<string[]>([
    "SYS_INIT: BROADCAST BEACON ONLINE",
    "SYS_SAT: SECURE Q-LINK TUNNEL STANDBY",
    "SYS_PING: STABLE AT 14ms",
    "SYS_READY: AWAITING USER CONNECTION"
  ]);
  const [ping, setPing] = useState(14);
  const [activeUplink, setActiveUplink] = useState(false);
  const [activeScenario, setActiveScenario] = useState<"leak" | "ddos" | "sync" | null>(null);
  const [simulatedLoad, setSimulatedLoad] = useState(12.4);
  const [isHoveredBook, setIsHoveredBook] = useState(false);
  const logsContainerRef = useRef<HTMLDivElement>(null);

  // Randomize ping and load slightly for realism
  useEffect(() => {
    const interval = setInterval(() => {
      setPing(prev => {
        const delta = Math.random() > 0.5 ? 1 : -1;
        const next = prev + delta;
        return next < 8 ? 8 : next > 22 ? 22 : next;
      });
      setSimulatedLoad(prev => {
        const delta = (Math.random() - 0.5) * 1.5;
        const next = prev + delta;
        return next < 5 ? 5 : next > 25 ? 25 : parseFloat(next.toFixed(1));
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const addLog = useCallback((message: string) => {
    const time = new Date().toLocaleTimeString().split(" ")[0];
    setLogs(prev => [...prev, `[${time}] ${message}`].slice(-6)); // keep last 6 logs
  }, []);

  useEffect(() => {
    if (logsContainerRef.current) {
      logsContainerRef.current.scrollTop = logsContainerRef.current.scrollHeight;
    }
  }, [logs]);

  const runScenario = (type: "leak" | "ddos" | "sync") => {
    if (activeScenario || activeUplink) return;
    setActiveScenario(type);
    setActiveUplink(true);

    const time = () => new Date().toLocaleTimeString().split(" ")[0];

    const leakLogs = [
      "CMD: SCANNING SYS MEMORY FOR LEAKS...",
      "ALERT: RES_LEAK DETECTED IN 'USER-SERVICE' (NODE_03)",
      "AGENT: ISOLATING CORRUPT POD CONTAINER...",
      "AGENT: DUMPING HEAP PROTOCOL & ANALYZING METRICS",
      "AGENT: REALLOCATING MEMORY & REBOOTING POD",
      "VERIFIED: MEMORY CONSUMPTION NORMALIZED AT 42.1%",
      "STATUS: AUTO-HEAL LOOP COMPLETE. OK."
    ];

    const ddosLogs = [
      "CMD: SCANNING NETWORK TRAFFIC PATTERNS...",
      "ALERT: ABNORMAL INGRESS DETECTED (240K REQ/SEC)",
      "AGENT: IDENTIFYING SOURCE IPS & PATTERN SIGNATURES",
      "AGENT: INITIATING SHIELD PROTOCOL (RATE-LIMITING)",
      "AGENT: DEPLOYING BLACKHOLE ROUTING FOR rogue IPS",
      "VERIFIED: INGRESS RETURNING TO BASELINE (1.2K REQ/SEC)",
      "STATUS: MITIGATION COMPLETE. THREAT BLOCKED."
    ];

    const syncLogs = [
      "CMD: CHECKING REPLICATION SYNC STATE...",
      "ALERT: REPL_LAG DETECTED (NODE_08 DESYNCED BY 412MS)",
      "AGENT: SUSPENDING SYNC UPLINK TO PREVENT CORRUPTION",
      "AGENT: COMPARING TRANSACTION LOGS & APPLYING DELTA",
      "AGENT: RE-ESTABLISHING RAFT CONSENSUS CHANNELS",
      "VERIFIED: ALL NODES SYNCHRONIZED (LAG < 1MS)",
      "STATUS: CONSENSUS RECOVERED. CLUSTER HEALTHY."
    ];

    const targetLogs = type === "leak" ? leakLogs : type === "ddos" ? ddosLogs : syncLogs;

    // Reset log feed to show the start of the action
    setLogs([`INIT: AGENT ASSIGNED TO EVENT [${type.toUpperCase()}]`]);

    let step = 0;
    const runNextStep = () => {
      if (step < targetLogs.length) {
        addLog(targetLogs[step]);
        step++;
        setTimeout(runNextStep, 950);
      } else {
        setActiveScenario(null);
        setActiveUplink(false);
      }
    };

    setTimeout(runNextStep, 800);
  };

  const handleTestConnection = () => {
    if (activeScenario || activeUplink) return;
    const scenarios: ("leak" | "ddos" | "sync")[] = ["leak", "ddos", "sync"];
    const randomScenario = scenarios[Math.floor(Math.random() * scenarios.length)];
    runScenario(randomScenario);
  };

  return (
    <section id="contact" className="w-full min-h-screen py-36 px-6 relative bg-[#000] overflow-hidden border-t border-white/[0.04] flex items-center justify-center">
      {/* Animated grid background */}
      <div className="absolute inset-0 z-0" style={{
        backgroundImage: `linear-gradient(rgba(0,255,65,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(0,255,65,0.025) 1px, transparent 1px)`,
        backgroundSize: "60px 60px",
      }} />

      {/* Central glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[600px] pointer-events-none z-0"
        style={{ background: "radial-gradient(ellipse, rgba(0,255,65,0.07) 0%, transparent 65%)" }} />

      <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        
        {/* LEFT COLUMN: The Interactive Console (5 Columns) */}
        <div className="col-span-1 lg:col-span-5 flex justify-center w-full">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="w-full max-w-md border border-white/[0.06] bg-[#030303]/85 backdrop-blur-md p-6 rounded-sm relative overflow-hidden group shadow-[0_0_50px_rgba(0,255,65,0.02)]"
          >
            {/* Green glowing outline on hover */}
            <div className="absolute inset-0 border border-[#00ff41]/0 group-hover:border-[#00ff41]/20 transition-colors duration-500 pointer-events-none rounded-sm" />
            
            {/* Cyber Brackets */}
            <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-[#00ff41]/30 group-hover:border-[#00ff41]/80 transition-all duration-300" />
            <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-[#00ff41]/30 group-hover:border-[#00ff41]/80 transition-all duration-300" />
            <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-[#00ff41]/30 group-hover:border-[#00ff41]/80 transition-all duration-300" />
            <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-[#00ff41]/30 group-hover:border-[#00ff41]/80 transition-all duration-300" />

            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/[0.06] pb-4 mb-6">
              <div className="flex items-center gap-2">
                <div className={`w-1.5 h-1.5 rounded-full ${activeUplink ? 'bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.8)]' : 'bg-[#00ff41] shadow-[0_0_8px_#00ff41]'} animate-pulse`} />
                <span className="font-mono text-[9px] tracking-[0.2em] font-bold text-white/50 uppercase">
                  {activeUplink ? 'SECURE_UPLINK_ESTABLISHING' : 'SECURE_UPLINK_ONLINE'}
                </span>
              </div>
              <span className="font-mono text-[9px] text-[#00ff41]/60 uppercase tracking-widest bg-[#00ff41]/5 px-2 py-0.5 border border-[#00ff41]/10 rounded-sm">
                TX_v3.9
              </span>
            </div>

            {/* RADAR / SIGNAL VISUALIZER */}
            <div className="relative aspect-video w-full border border-white/[0.04] bg-black/60 rounded-sm overflow-hidden flex items-center justify-center mb-6">
              {/* Radar Grid Lines */}
              <div className="absolute inset-0 opacity-[0.1] bg-[radial-gradient(circle,rgba(255,255,255,0.15)_1px,transparent_1px)] bg-[size:16px_16px]" />
              
              {/* Concentric Radar Rings */}
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                className="absolute w-44 h-44 rounded-full border border-[#00ff41]/5 flex items-center justify-center"
              >
                <div className="w-full h-full rounded-full border border-dashed border-[#00ff41]/10 absolute" />
                <div className="w-28 h-28 rounded-full border border-dashed border-[#00ff41]/20 absolute" />
                <div className="w-16 h-16 rounded-full border border-[#00ff41]/30 absolute flex items-center justify-center">
                  <div className="w-8 h-8 rounded-full bg-[#00ff41]/5 border border-[#00ff41]/40 flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-[#00ff41] animate-ping" />
                  </div>
                </div>
                {/* Radar Sweep Line */}
                <div className="absolute top-0 bottom-1/2 left-1/2 right-1/2 w-0.5 bg-gradient-to-t from-transparent to-[#00ff41]/60 origin-bottom" style={{ transform: "rotate(45deg)" }} />
              </motion.div>

              {/* Pulsing signal waves */}
              <motion.div 
                animate={{ scale: [1, 2], opacity: [0.6, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeOut" }}
                className="absolute w-24 h-24 rounded-full border border-[#00ff41]/40"
              />
              <motion.div 
                animate={{ scale: [1, 2], opacity: [0.6, 0] }}
                transition={{ duration: 4, delay: 2, repeat: Infinity, ease: "easeOut" }}
                className="absolute w-24 h-24 rounded-full border border-[#00ff41]/40"
              />

              {/* Futuristic Crosshair */}
              <div className="absolute top-0 bottom-0 left-1/2 w-px bg-white/[0.05]" />
              <div className="absolute left-0 right-0 top-1/2 h-px bg-white/[0.05]" />

              {/* Dynamic Soundwave Visualizer overlay */}
              <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end h-8 gap-0.5 opacity-40">
                {Array.from({ length: 28 }).map((_, i) => (
                  <motion.div
                    key={i}
                    animate={{
                      height: activeUplink 
                        ? [4, Math.random() * 28 + 4, 4] 
                        : isHoveredBook 
                          ? [4, Math.random() * 20 + 4, 4] 
                          : [4, Math.random() * 12 + 4, 4]
                    }}
                    transition={{
                      duration: 0.5 + Math.random() * 0.4,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                    className={`w-[3px] rounded-t-sm ${activeUplink ? 'bg-[#00ff41]' : isHoveredBook ? 'bg-white' : 'bg-[#00ff41]/60'}`}
                  />
                ))}
              </div>

              {/* Connection Status Label Overlay */}
              <div className="absolute top-3 left-3 bg-black/80 px-2 py-0.5 border border-white/[0.06] rounded-sm flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00ff41] animate-ping" />
                <span className="font-mono text-[7px] font-bold tracking-widest text-white/70 uppercase">SIG_STRONG</span>
              </div>

              <div className="absolute top-3 right-3 bg-black/80 px-2 py-0.5 border border-white/[0.06] rounded-sm">
                <span className="font-mono text-[7px] font-bold tracking-widest text-[#00ff41]/80">{simulatedLoad}% LOAD</span>
              </div>
            </div>

            {/* REAL-TIME STATS GRID */}
            <div className="grid grid-cols-3 gap-2 mb-4">
              <div className="bg-white/[0.02] border border-white/[0.04] p-3 rounded-sm text-center">
                <span className="block font-mono text-[7px] text-white/30 uppercase tracking-wider mb-1">Latency</span>
                <span className="font-mono text-xs font-bold text-white tracking-wide">
                  {ping}ms
                </span>
              </div>
              <div className="bg-white/[0.02] border border-white/[0.04] p-3 rounded-sm text-center">
                <span className="block font-mono text-[7px] text-white/30 uppercase tracking-wider mb-1">Cipher</span>
                <span className="font-mono text-[9px] font-bold text-[#00ff41] tracking-wide">
                  AES-512
                </span>
              </div>
              <div className="bg-white/[0.02] border border-white/[0.04] p-3 rounded-sm text-center">
                <span className="block font-mono text-[7px] text-white/30 uppercase tracking-wider mb-1">Packet Loss</span>
                <span className="font-mono text-xs font-bold text-white tracking-wide">
                  0.00%
                </span>
              </div>
            </div>

            {/* SCENARIO SELECTOR */}
            <div className="mb-4">
              <span className="block font-mono text-[8px] text-white/30 uppercase tracking-widest mb-2">&gt; SELECT AGENT MISSION SCENARIO</span>
              <div className="grid grid-cols-3 gap-1.5">
                {[
                  { id: "leak", label: "Fix Leak", activeColor: "border-[#00ff41]/50 text-[#00ff41] bg-[#00ff41]/5" },
                  { id: "ddos", label: "Block DDoS", activeColor: "border-red-500/50 text-red-500 bg-red-500/5" },
                  { id: "sync", label: "Sync Node", activeColor: "border-amber-500/50 text-amber-500 bg-amber-500/5" }
                ].map((s) => (
                  <button
                    key={s.id}
                    disabled={activeUplink}
                    onClick={() => runScenario(s.id as "leak" | "ddos" | "sync")}
                    className={`border font-mono text-[9px] py-1.5 px-2 rounded-sm transition-all duration-300 cursor-pointer ${
                      activeScenario === s.id 
                        ? s.activeColor 
                        : 'border-white/10 text-white/45 bg-transparent hover:border-white/20 hover:text-white/75 disabled:opacity-30 disabled:pointer-events-none'
                    }`}
                  >
                    [{s.label}]
                  </button>
                ))}
              </div>
            </div>

            {/* INTERACTIVE TERMINAL LOG FEED */}
            <div ref={logsContainerRef} className="bg-black/90 border border-white/[0.06] p-4 rounded-sm font-mono text-[10px] text-white/60 space-y-1.5 min-h-[120px] max-h-[120px] overflow-y-auto flex flex-col justify-start">
              {logs.map((log, idx) => {
                let colorClass = "text-white/60";
                if (log.includes("SUCCESS") || log.includes("READY") || log.includes("VERIFIED") || log.includes("STATUS:") || log.includes("COMPLETE") || log.includes("HEALTHY")) colorClass = "text-[#00ff41]";
                else if (log.includes("CMD:")) colorClass = "text-amber-400";
                else if (log.includes("ALERT:")) colorClass = "text-red-500 font-bold animate-pulse";
                else if (log.includes("AGENT:")) colorClass = "text-[#00ff41]/80";
                else if (log.includes("SYS_SAT") || log.includes("INIT:")) colorClass = "text-white/40";
                return (
                  <div key={idx} className={`${colorClass} leading-relaxed`}>
                    &gt; {log}
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* RIGHT COLUMN: The Immersive CTA Text & Controls (7 Columns) */}
        <div className="col-span-1 lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-3 px-4 py-2 mb-8 border border-white/10 bg-white/[0.02] backdrop-blur-sm text-[10px] font-bold tracking-[0.4em] uppercase text-white/60"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#00ff41]" />
            FINAL TRANSMISSION
            <span className="h-1.5 w-1.5 rounded-full bg-[#00ff41]" />
          </motion.div>

          <h2 className="text-[clamp(2.5rem,6.5vw,5.5rem)] font-black tracking-[-0.04em] leading-[0.92] mb-6">
            The Future of<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-br from-[#00ff41] via-white to-white/20">
              Operations
            </span>
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00ff41] via-white to-white/70">
              Is Autonomous.
            </span>
          </h2>

          <p className="text-white/40 text-base md:text-lg font-light max-w-xl mb-12 leading-relaxed tracking-wide">
            Stop reacting to tickets. Partner with a self-healing operational fabric built to run itself, scale with your needs, and eliminate downtime.
          </p>

          {/* Action Row */}
          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 w-full sm:w-auto">
            {/* Primary Booking Button */}
            <button
              data-testid="button-book-call-cta"
              style={{ height: "60px", boxSizing: "border-box" }}
              onMouseEnter={() => {
                setIsHoveredBook(true);
                addLog("CMD: INITIATING CALENDAR HANDSHAKE");
              }}
              onMouseLeave={() => {
                setIsHoveredBook(false);
              }}
              className="group relative w-64 p-0 m-0 flex items-center justify-center font-bold text-xs tracking-[0.25em] uppercase text-black bg-[#00ff41] border border-[#00ff41] box-border overflow-hidden transition-all duration-300 hover:shadow-[0_0_60px_rgba(0,255,65,0.4)] hover:scale-[1.02]"
            >
              <span className="relative z-10 flex items-center gap-3">
                Book a Call
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
              </span>
              <motion.div
                className="absolute inset-0 bg-white"
                initial={{ x: "-100%" }}
                whileHover={{ x: "0%" }}
                transition={{ duration: 0.3 }}
              />
            </button>

            {/* Interactive "Test Uplink Connection" Button */}
            <button
              data-testid="button-test-uplink"
              style={{ height: "60px", boxSizing: "border-box" }}
              onClick={handleTestConnection}
              className="group relative w-64 p-0 m-0 flex items-center justify-center font-bold text-xs tracking-[0.25em] uppercase text-white border border-white/10 bg-transparent box-border hover:border-[#00ff41]/50 hover:text-[#00ff41] transition-all duration-300 backdrop-blur-sm"
            >
              {/* Outer cyber corners on button */}
              <div className="absolute top-0 left-0 w-1.5 h-1.5 border-t border-l border-white/10 group-hover:border-[#00ff41] transition-colors" />
              <div className="absolute bottom-0 right-0 w-1.5 h-1.5 border-b border-r border-white/10 group-hover:border-[#00ff41] transition-colors" />

              <span className="relative z-10 flex items-center gap-2">
                {activeUplink ? (
                  <>
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    Connecting...
                  </>
                ) : (
                  <>
                    <Wifi className="w-3.5 h-3.5 group-hover:animate-pulse" />
                    Test Q-Uplink
                  </>
                )}
              </span>
            </button>
          </div>

          {/* Subtext Bullet Points */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-12 text-[10px] font-mono tracking-[0.25em] uppercase text-white/30 flex items-center justify-center lg:justify-start gap-4 flex-wrap"
          >
            <span>No Contracts.</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#00ff41]/40" />
            <span>No Tickets.</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#00ff41]/40" />
            <span>Just Results.</span>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

/* ─── Main Page ────────────────────────────────────────────────── */
export default function Home() {
  const { scrollYProgress } = useScroll();
  const progressWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  const bentoCards = [
    { icon: Activity, title: "Autonomous Monitoring", subtext: "Real-time infrastructure health, proactively resolved before you notice.", accent: "#00ff41", span: "md:col-span-1", height: "min-h-[340px]" },
    { icon: Bot, title: "AI Help Desk", subtext: "Instant AI-first support that learns your business context.", accent: "#8892a4", span: "md:col-span-1", height: "min-h-[340px]" },
    { icon: Terminal, title: "Agentic Orchestration", subtext: "Blast away fragile \"if-then-that\" rules. Our autonomous agents adapt dynamically to resolve complex infrastructure states.", accent: "#ffffff", span: "md:col-span-1", height: "min-h-[340px]" },
    { icon: Cpu, title: "AI Infrastructure", subtext: "Cloud-native AI infrastructure designed to scale without limits.", accent: "#cc0000", span: "md:col-span-1", height: "min-h-[340px]" },
    { icon: ShieldAlert, title: "Predictive Support Systems", subtext: "Anticipate failures before they happen with predictive AI models.", accent: "#8892a4", span: "md:col-span-1", height: "min-h-[340px]" },
    { icon: BrainCircuit, title: "Operational Intelligence", subtext: "Transform raw operational data into strategic business intelligence.", accent: "#00ff41", span: "md:col-span-1", height: "min-h-[340px]" },
  ];

  return (
    <main className="w-full bg-[#000000] text-white overflow-x-hidden">
      {/* Scroll progress bar */}
      <motion.div className="fixed top-0 left-0 h-[2px] bg-[#00ff41] z-[200] origin-left" style={{ width: progressWidth }} />

      <MouseSpotlight />
      <Header />

      {/* Film grain overlay */}
      <div className="fixed inset-0 pointer-events-none z-40 bg-noise mix-blend-overlay opacity-[0.03]" />

      {/* ═══ HERO ═══════════════════════════════════════════════ */}
      <section id="system" className="relative w-full min-h-[100dvh] flex flex-col justify-center items-center px-6 overflow-hidden">
        {/* Cybersecurity Movie Banner Background */}
        <div className="absolute inset-0 w-full h-full overflow-hidden z-0 select-none pointer-events-none">
          <motion.img
            src="/hero_cyber_bg.png?v=4"
            alt="Cybersecurity Banner"
            initial={{ scale: 1.08, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.5 }}
            transition={{ duration: 2.8, ease: "easeOut" }}
            className="w-full h-full object-cover"
          />
          {/* Overlay gradients to blend image into the dark theme */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#000000] via-black/35 to-[#000000]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,#000000_95%)]" />
        </div>

        <ParticleCanvas />

        {/* Background grid */}
        <div className="absolute inset-0 z-0" style={{
          backgroundImage: `linear-gradient(rgba(0,255,65,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(0,255,65,0.02) 1px, transparent 1px)`,
          backgroundSize: "80px 80px",
        }} />

        {/* Glow orbs */}
        <div className="absolute top-0 left-1/4 w-[800px] h-[800px] rounded-full pointer-events-none z-0"
          style={{ background: "radial-gradient(circle, rgba(0,255,65,0.05) 0%, transparent 70%)", transform: "translate(-50%,-30%)" }} />
        <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] rounded-full pointer-events-none z-0"
          style={{ background: "radial-gradient(circle, rgba(204,0,0,0.04) 0%, transparent 70%)", transform: "translate(50%,30%)" }} />

        {/* Absolute Stretchy Right Scrolling Column */}
        <div className="absolute top-0 bottom-0 right-0 lg:right-6 xl:right-16 w-full lg:w-[530px] hidden lg:block z-10 pointer-events-none">
          <HeroVerticalLoop />
        </div>

        {/* Content */}
        <div className="relative z-20 max-w-7xl mx-auto w-full px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center mt-16">
          {/* Left Text Column */}
          <div className="col-span-1 lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-3 px-4 py-2 mb-8 border border-[#00ff41]/20 bg-[#00ff41]/[0.04] backdrop-blur-sm text-[10px] font-bold tracking-[0.4em] uppercase text-[#00ff41]"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00ff41] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00ff41]" />
              </span>
              Ambient D — Respectfully Rebellious Tech
            </motion.div>

            <h1 className="text-[clamp(2.2rem,6vw,4.8rem)] font-black tracking-[-0.04em] leading-[0.95] mb-8 text-white">
              <SplitReveal text="The Post-MSP" delay={0.1} />
              <br />
              <SplitReveal text="Era Starts" delay={0.3} />{" "}
              <motion.span
                initial={{ opacity: 0, y: 60 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.65, ease: [0.16, 1, 0.3, 1] }}
                className="inline-block text-transparent bg-clip-text bg-gradient-to-br from-[#00ff41] via-white to-white/30"
              >Here.</motion.span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="text-base md:text-lg text-white/50 font-light max-w-xl mb-10 leading-relaxed tracking-wide"
            >
              AI-native infrastructure, automation, and operational intelligence for modern businesses.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1.1, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 w-full sm:w-auto"
            >
              <button
                data-testid="button-enter-system"
                style={{ height: "52px", boxSizing: "border-box" }}
                className="group relative w-60 p-0 m-0 flex items-center justify-center font-bold text-sm tracking-widest uppercase text-black bg-[#00ff41] border border-[#00ff41] box-border overflow-hidden transition-all duration-300 hover:shadow-[0_0_40px_rgba(0,255,65,0.5)] hover:scale-[1.02]"
              >
                <span className="relative z-10 flex items-center gap-2 leading-none">
                  Enter the System
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              </button>
              <button
                data-testid="button-book-call-hero"
                style={{ height: "52px", boxSizing: "border-box" }}
                className="group relative w-60 p-0 m-0 flex items-center justify-center font-bold text-sm tracking-widest uppercase text-white border border-white/15 box-border hover:border-white/40 hover:bg-white/[0.04] transition-all duration-300 backdrop-blur-sm"
              >
                <span className="relative z-10 flex items-center justify-center leading-none">
                  Book a Call
                </span>
              </button>
            </motion.div>
          </div>

          {/* Right Spacer Column */}
          <div className="col-span-1 lg:col-span-5 hidden lg:block" />
        </div>
      </section>




      {/* ═══ MARQUEE ════════════════════════════════════════════ */}
      <Marquee />

      {/* ═══ NOW PLAYING ════════════════════════════════════════ */}
      <section className="w-full py-36 px-6 bg-[#020202] relative overflow-hidden">
        {/* Large ambient glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[600px] pointer-events-none"
          style={{ background: "radial-gradient(ellipse, rgba(0,255,65,0.025) 0%, transparent 70%)" }} />

        <div className="max-w-7xl mx-auto relative z-10">
          <FadeUp className="mb-20 flex flex-col gap-3">
            <p className="text-[10px] font-bold tracking-[0.5em] uppercase text-[#00ff41]/70 flex items-center gap-4">
              <span className="h-px bg-[#00ff41]/30 w-16" />
              Now Playing
            </p>
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter leading-none text-white">
              Three Revolutions.<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00ff41] via-white to-white/70">One Platform.</span>
            </h2>
          </FadeUp>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                num: "01", title: "Autonomous Operator", sub: "AI-powered infrastructure replacement",
                accent: "#00ff41", glow: "rgba(0,255,65,0.15)",
                lines: true,
                image: "/card_bg_1.png?v=2"
              },
              {
                num: "02", title: "Infrastructure Insurgent", sub: "Breaking outdated support models",
                accent: "#cc0000", glow: "rgba(204,0,0,0.15)",
                glitch: true,
                image: "/card_bg_2.png?v=2"
              },
              {
                num: "03", title: "Intelligence Layer", sub: "AI operations and business intelligence",
                accent: "#8892a4", glow: "rgba(136,146,164,0.12)",
                grid: true,
                image: "/card_bg_3.png?v=2"
              },
            ].map((card, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.9, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
              >
                <TiltCard className="group relative aspect-[3/3.9] cursor-pointer">
                  {/* Outer glow */}
                  <div className="absolute -inset-px opacity-20 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                    style={{ background: `radial-gradient(ellipse at 50% 100%, ${card.glow}, transparent 70%)`, filter: "blur(20px)" }} />

                  {/* Card body */}
                  <div className="absolute inset-0 overflow-hidden flex flex-col bg-[#040405]"
                    style={{
                      border: `1px solid ${card.accent}20`,
                      boxShadow: `0 0 15px ${card.glow}10`,
                      transition: "border-color 0.5s, box-shadow 0.5s",
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLElement).style.borderColor = `${card.accent}60`;
                      (e.currentTarget as HTMLElement).style.boxShadow = `0 0 65px ${card.glow}, inset 0 0 60px ${card.accent}05`;
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLElement).style.borderColor = `${card.accent}20`;
                      (e.currentTarget as HTMLElement).style.boxShadow = `0 0 15px ${card.glow}10`;
                    }}
                  >
                    {/* Top Section: Logo Container */}
                    <div className="relative h-[60%] w-full flex items-center justify-center border-b border-white/[0.06] overflow-hidden bg-white/[0.01] group-hover:bg-white/[0.02] transition-colors duration-500">
                      {/* Grid background */}
                      <div className="absolute inset-0 opacity-[0.05] group-hover:opacity-[0.08] transition-opacity duration-500"
                        style={{
                          backgroundImage: `linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)`,
                          backgroundSize: "20px 20px"
                        }}
                      />

                      {/* Neon glow orb behind logo */}
                      <div className="absolute w-[180px] h-[180px] rounded-full blur-[65px] opacity-25 group-hover:opacity-50 group-hover:scale-110 transition-all duration-700 pointer-events-none"
                        style={{ backgroundColor: card.accent }}
                      />

                      {/* Corner Brackets */}
                      <div className="absolute top-3 left-3 w-3 h-3 border-t border-l opacity-30 group-hover:opacity-100 transition-opacity duration-500" style={{ color: card.accent }} />
                      <div className="absolute top-3 right-3 w-3 h-3 border-t border-r opacity-30 group-hover:opacity-100 transition-opacity duration-500" style={{ color: card.accent }} />
                      <div className="absolute bottom-3 left-3 w-3 h-3 border-b border-l opacity-30 group-hover:opacity-100 transition-opacity duration-500" style={{ color: card.accent }} />
                      <div className="absolute bottom-3 right-3 w-3 h-3 border-b border-r opacity-30 group-hover:opacity-100 transition-opacity duration-500" style={{ color: card.accent }} />

                      {/* Modules details top tags */}
                      <div className="absolute top-4 left-4 font-mono text-[8px] font-bold tracking-widest opacity-25 flex items-center gap-1.5 select-none">
                        <span className="w-1 h-1 rounded-full bg-white/50 group-hover:bg-white animate-pulse" />
                        <span>SYS_ACTIVE</span>
                      </div>

                      <div className="absolute top-4 right-4 font-mono text-[8px] font-bold tracking-widest opacity-35 group-hover:opacity-80 transition-opacity duration-300 select-none" style={{ color: card.accent }}>
                        [ MOD-{card.num} ]
                      </div>

                      {/* Floating logo image */}
                      {card.image && (
                        <motion.img
                          src={card.image}
                          alt={card.title}
                          animate={{ y: [0, -6, 0] }}
                          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                          className={`${i === 0 ? "w-[88%] h-[88%]" : "w-[75%] h-[75%]"} object-contain opacity-95 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500 select-none z-10`}
                        />
                      )}
                    </div>

                    {/* Bottom Section: Details */}
                    <div className="h-[40%] p-6 flex flex-col justify-between relative bg-black/40 flex-1">
                      {/* Connection node on divider */}
                      <div className="absolute top-0 left-8 -translate-y-1/2 w-1.5 h-1.5 rounded-full transition-all duration-500"
                        style={{ backgroundColor: card.accent, boxShadow: `0 0 10px ${card.accent}` }} />

                      {/* Diagonal accent lines */}
                      {card.lines && <>
                        <div className="absolute top-0 right-[25%] w-px h-full bg-gradient-to-b from-transparent via-[#00ff41]/10 to-transparent group-hover:via-[#00ff41]/20 transition-all duration-700" />
                        <div className="absolute top-[20%] left-0 w-full h-px bg-gradient-to-r from-transparent via-[#00ff41]/05 to-transparent" />
                      </>}

                      {/* Glitch lines */}
                      {card.glitch && <div className="absolute inset-0 overflow-hidden pointer-events-none">
                        <motion.div
                          animate={{ x: ["-100%", "200%"] }}
                          transition={{ duration: 4, repeat: Infinity, repeatDelay: 3, ease: "linear" }}
                          className="absolute top-[15%] left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#cc0000]/20 to-transparent opacity-0 group-hover:opacity-100"
                        />
                      </div>}

                      {/* Dot grid */}
                      {card.grid && <div className="absolute inset-0 opacity-5 group-hover:opacity-10 transition-opacity duration-500"
                        style={{ backgroundImage: `radial-gradient(circle, #8892a4 1px, transparent 1px)`, backgroundSize: "24px 24px" }} />}

                      <div>
                        <div className="h-px mb-3.5 w-8 transition-all duration-500 group-hover:w-16"
                          style={{ backgroundColor: card.accent }} />
                        <h3 className="text-xl font-bold mb-1.5 leading-tight tracking-tight text-white group-hover:text-white transition-colors duration-300">
                          {card.title}
                        </h3>
                        <p className="text-xs text-white/50 leading-relaxed group-hover:text-white/70 transition-colors duration-300">
                          {card.sub}
                        </p>
                      </div>

                      <button
                        data-testid={`button-trailer-${i}`}
                        className="w-fit flex items-center gap-2 text-[10px] font-bold tracking-[0.25em] uppercase transition-all duration-300 group/btn"
                        style={{ color: card.accent }}
                      >
                        Watch Trailer
                        <ArrowUpRight className="w-3 h-3 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                      </button>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ STATS BAR ══════════════════════════════════════════ */}
      <section className="w-full border-y border-white/[0.05] bg-[#020202]">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 divide-x divide-white/[0.05]">
          {[
            { value: "99.9%", label: "Uptime SLA" },
            { value: "10×", label: "Faster Resolution" },
            { value: "< 30s", label: "AI Response Time" },
            { value: "Zero", label: "Tickets. Ever." },
          ].map((s) => <AnimatedStat key={s.label} {...s} />)}
        </div>
      </section>

      {/* ═══ THE PROBLEM & RESOLUTION ═══════════════════════════ */}
      <section className="w-full py-36 px-6 bg-[#000] border-y border-white/[0.05] overflow-hidden relative">
        {/* Subtle grid background */}
        <div className="absolute inset-0 z-0" style={{
          backgroundImage: `linear-gradient(rgba(204,0,0,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(204,0,0,0.015) 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
        }} />
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none z-0"
          style={{ background: "radial-gradient(circle, rgba(204,0,0,0.02) 0%, transparent 70%)" }} />
        <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none z-0"
          style={{ background: "radial-gradient(circle, rgba(0,255,65,0.03) 0%, transparent 70%)" }} />

        <div className="max-w-7xl mx-auto relative z-10">
          <FadeUp className="mb-20 text-center flex flex-col items-center">
            <p className="text-[10px] font-bold tracking-[0.5em] uppercase text-[#cc0000]/80 flex items-center gap-4 mb-4">
              <span className="h-px bg-[#cc0000]/30 w-16" />
              The Dilemma
            </p>
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter leading-none text-white max-w-3xl">
              IT Operations are Broken.<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00ff41] via-white to-white/70">We Re-Engineered the Fabric.</span>
            </h2>
          </FadeUp>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left side: Legacy IT Nightmare */}
            <div className="lg:col-span-5 flex flex-col gap-6 justify-center">
              <div className="flex flex-col gap-2 mb-2">
                <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-white/30">The Legacy Model</span>
                <h3 className="text-2xl font-bold tracking-tight text-[#cc0000] flex items-center gap-2">
                  <span className="inline-block w-2 h-2 rounded-full bg-[#cc0000] animate-pulse" />
                  Fragile If-Then Rules
                </h3>
              </div>

              {[
                { id: "01", text: "Static rulebooks break under unexpected edge cases." },
                { id: "02", text: "Ticket routing delays critical incident response." },
                { id: "03", text: "Custom scripts require constant human maintenance." }
              ].map((problem, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: i * 0.1 }}
                  className="group relative p-6 border border-white/[0.04] bg-[#030000] hover:border-[#cc0000]/30 transition-all duration-300 rounded-sm"
                >
                  <div className="absolute top-0 right-0 w-24 h-full bg-gradient-to-l from-[#cc0000]/[0.01] to-transparent pointer-events-none" />
                  <div className="flex items-center gap-5">
                    <span className="text-sm font-mono font-bold text-[#cc0000]/40 group-hover:text-[#cc0000] transition-colors">{problem.id}</span>
                    <h4 className="text-lg md:text-xl font-bold text-white/70 group-hover:text-white transition-colors">{problem.text}</h4>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Middle vs Divider */}
            <div className="lg:col-span-2 flex flex-row lg:flex-col items-center justify-center gap-4 py-6 lg:py-0">
              <div className="h-px lg:w-px flex-1 bg-gradient-to-r lg:bg-gradient-to-b from-transparent via-[#cc0000]/30 to-transparent" />
              <div className="font-mono text-xs font-black tracking-widest text-white/20 border border-white/10 p-2.5 rounded-full aspect-square flex items-center justify-center">VS</div>
              <div className="h-px lg:w-px flex-1 bg-gradient-to-r lg:bg-gradient-to-b from-transparent via-[#00ff41]/30 to-transparent" />
            </div>

            {/* Right side: Ambient D Autonomous Engine */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div className="flex flex-col gap-2 mb-5">
                <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-[#00ff41]">The Ambient D Autopilot</span>
                <h3 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
                  <span className="inline-block w-2 h-2 rounded-full bg-[#00ff41] animate-ping" />
                  Autonomous Control
                </h3>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1 }}
                className="group relative flex-1 p-8 border border-[#00ff41]/10 bg-[#000200] hover:border-[#00ff41]/30 transition-all duration-500 rounded-sm flex flex-col justify-between min-h-[400px] overflow-hidden"
              >
                {/* Tech grid inside console */}
                <div className="absolute inset-0 opacity-[0.02] group-hover:opacity-[0.04] transition-opacity duration-500 pointer-events-none bg-[linear-gradient(45deg,#00ff41_25%,transparent_25%,transparent_50%,#00ff41_50%,#00ff41_75%,transparent_75%,transparent)] bg-[size:10px_10px]" />
                
                {/* Green accent corners */}
                <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-[#00ff41]/40 group-hover:border-[#00ff41] transition-all duration-300" />
                <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-[#00ff41]/40 group-hover:border-[#00ff41] transition-all duration-300" />
                <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-[#00ff41]/40 group-hover:border-[#00ff41] transition-all duration-300" />
                <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-[#00ff41]/40 group-hover:border-[#00ff41] transition-all duration-300" />

                {/* Console header */}
                <div className="flex items-center justify-between border-b border-white/[0.04] pb-4 mb-6">
                  <div className="flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-[#00ff41]" />
                    <span className="font-mono text-xs font-bold tracking-widest text-white/60 uppercase">SYSTEM_OPERATOR_CONSOLE</span>
                  </div>
                  <span className="px-2 py-0.5 rounded-sm bg-[#00ff41]/10 border border-[#00ff41]/20 font-mono text-[9px] text-[#00ff41] uppercase tracking-widest animate-pulse">ACTIVE_OK</span>
                </div>

                {/* Central Client Statement */}
                <div className="flex-1 flex flex-col justify-center py-6">
                  <span className="font-mono text-[9px] text-white/30 uppercase tracking-widest mb-2">&gt; AGENTIC REASONING</span>
                  <h4 className="text-3xl md:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-br from-[#00ff41] via-white to-white/70 leading-[1.1] tracking-tight">
                    Dynamic adaptation, not static rules.
                  </h4>
                </div>

                {/* Simulated Console Stats */}
                <div className="grid grid-cols-2 gap-4 bg-[#00ff41]/[0.01] border border-white/[0.03] p-4 rounded-sm">
                  <div>
                    <span className="block text-[9px] font-mono text-white/30 uppercase tracking-widest mb-1">Queue Status</span>
                    <span className="font-mono text-sm font-bold text-white uppercase flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#00ff41] shadow-[0_0_8px_#00ff41]" />
                      0 Tickets
                    </span>
                  </div>
                  <div>
                    <span className="block text-[9px] font-mono text-white/30 uppercase tracking-widest mb-1">Monitored Nodes</span>
                    <span className="font-mono text-sm font-bold text-white uppercase">1,420 / 1,420</span>
                  </div>
                  <div>
                    <span className="block text-[9px] font-mono text-white/30 uppercase tracking-widest mb-1">Self-Healing</span>
                    <span className="font-mono text-sm font-bold text-[#00ff41] uppercase">99.8% Auto</span>
                  </div>
                  <div>
                    <span className="block text-[9px] font-mono text-white/30 uppercase tracking-widest mb-1">SLA Violation</span>
                    <span className="font-mono text-sm font-bold text-white/40 uppercase">0.00%</span>
                  </div>
                </div>

                {/* Console footer sweep */}
                <div className="mt-6 pt-4 border-t border-white/[0.04] flex items-center justify-between text-[9px] font-mono text-white/30 tracking-widest">
                  <span>SWEEP_STATUS: MONITORING</span>
                  <span>AUTOPILOT_v2.4.1</span>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ FEATURES BENTO ═════════════════════════════════════ */}
      <section id="operations" className="w-full py-36 px-6 bg-[#020202] relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <FadeUp className="mb-20">
            <p className="text-[10px] font-bold tracking-[0.5em] uppercase text-[#00ff41]/70 flex items-center gap-4 mb-4">
              <span className="h-px bg-[#00ff41]/30 w-16" />
              What Ambient D Does
            </p>
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter leading-none">
              Operational<br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00ff41] via-white to-white/70">Precision.</span>
            </h2>
          </FadeUp>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {bentoCards.map((card, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 50, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.8, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className={`group relative overflow-hidden ${card.span} ${card.height}`}
                style={{
                  background: `radial-gradient(ellipse at 20% 20%, ${card.accent}12 0%, #060606 50%)`,
                  border: "1px solid rgba(255,255,255,0.06)",
                  transition: "border-color 0.4s, box-shadow 0.4s, transform 0.4s",
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.borderColor = `${card.accent}40`;
                  el.style.boxShadow = `0 0 50px ${card.accent}15, inset 0 0 50px ${card.accent}05`;
                  el.style.transform = "scale(1.015)";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.borderColor = "rgba(255,255,255,0.06)";
                  el.style.boxShadow = "none";
                  el.style.transform = "scale(1)";
                }}
              >
                {/* Corner accent */}
                <div className="absolute top-0 right-0 w-24 h-24 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{ background: `radial-gradient(circle at top right, ${card.accent}20, transparent 70%)` }} />

                {/* Animated border top */}
                <motion.div
                  className="absolute top-0 left-0 h-[1px] bg-gradient-to-r from-transparent to-transparent"
                  style={{ width: "0%" }}
                  whileHover={{ width: "100%" }}
                  transition={{ duration: 0.4 }}
                  initial={false}
                />
                <div
                  className="absolute top-0 left-0 h-[1px] w-0 group-hover:w-full transition-all duration-500"
                  style={{ background: `linear-gradient(90deg, transparent, ${card.accent}80, transparent)` }}
                />

                <div className="absolute inset-0 p-8 md:p-10 flex flex-col justify-between z-10">
                  <div>
                    <div className="relative w-12 h-12 flex items-center justify-center mb-6">
                      <div className="absolute inset-0 rounded-full opacity-20"
                        style={{ backgroundColor: card.accent, filter: "blur(12px)" }} />
                      <card.icon className="w-7 h-7 relative z-10" style={{ color: card.accent }} strokeWidth={1.5} />
                    </div>
                    <h3 className="text-2xl md:text-3xl font-black tracking-tight mb-3 leading-tight">{card.title}</h3>
                    <p className="text-white/40 text-base leading-relaxed group-hover:text-white/60 transition-colors duration-300">{card.subtext}</p>
                  </div>
                  <div className="flex items-center gap-3 pt-6">
                    <div className="h-px flex-1 max-w-[40px] transition-all duration-500 group-hover:max-w-[60px]"
                      style={{ backgroundColor: `${card.accent}60` }} />
                    <span className="text-[9px] font-bold tracking-[0.4em] uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      style={{ color: card.accent }}>Learn more</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ MARQUEE 2 ══════════════════════════════════════════ */}
      <Marquee />

      {/* ═══ FINAL CTA ══════════════════════════════════════════ */}
      <FinalTransmission />

      <Footer />

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes glitch-slide { 0% { transform: translateX(-100%); } 100% { transform: translateX(100%); } }
        @keyframes glitch-slide-reverse { 0% { transform: translateX(100%); } 100% { transform: translateX(-100%); } }
      ` }} />
    </main>
  );
}
