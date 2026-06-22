import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import {
  Sparkles,       // ✨ used for the AI label icon
  ArrowRight,     // → arrow inside CTA button
  CheckCircle2,   // ✓ used in feature badges
  Briefcase,      // 💼 job icon
  FileText,       // 📄 resume icon
  TrendingUp,     // 📈 pipeline icon
  Zap,            // ⚡ speed icon
} from "lucide-react";

/* ─────────────────────────────────────────────
   HELPER: Typewriter hook
   – Cycles through an array of strings,
     typing one character at a time, then
     pausing, then erasing, then moving on.
   ───────────────────────────────────────────── */
function useTypewriter(words, speed = 70, pause = 1800) {
  const [display, setDisplay] = useState(""); // what is currently shown on screen
  const [wordIdx, setWordIdx] = useState(0);   // which word in the array we're on
  const [typing, setTyping] = useState(true); // true = typing forward, false = erasing

  useEffect(() => {
    const currentWord = words[wordIdx];

    // setTimeout fires ONE character at a time
    const timer = setTimeout(() => {
      if (typing) {
        // If we haven't finished typing the word yet, add one more character
        if (display.length < currentWord.length) {
          setDisplay(currentWord.slice(0, display.length + 1));
        } else {
          // Word fully typed → wait `pause` ms, then start erasing
          setTimeout(() => setTyping(false), pause);
        }
      } else {
        // Erasing: remove one character
        if (display.length > 0) {
          setDisplay(display.slice(0, -1));
        } else {
          // Fully erased → move to next word
          setTyping(true);
          setWordIdx((i) => (i + 1) % words.length);
        }
      }
    }, typing ? speed : speed / 2); // erase twice as fast

    return () => clearTimeout(timer); // cleanup to avoid stacking timers
  }, [display, typing, wordIdx, words, speed, pause]);

  return display;
}

/* ─────────────────────────────────────────────
   SUB-COMPONENT: FloatingHologram
   – A glassy card that floats in from a
     given direction using Framer Motion.
   Props:
     icon       – React node (Lucide icon)
     title      – card heading
     desc       – card body text
     delay      – animation delay (seconds)
     direction  – "left" | "right" | "up" | "down"
   ───────────────────────────────────────────── */
function FloatingHologram({ icon, title, desc, delay = 0, direction = "up" }) {
  // Map direction string → initial x/y offset so the card slides IN from that side
  const dirMap = {
    up: { y: 30, x: 0 },
    down: { y: -30, x: 0 },
    left: { y: 0, x: -30 },
    right: { y: 0, x: 30 },
  };
  const initial = dirMap[direction];

  return (
    <motion.div
      // Start invisible and offset, then animate to full opacity / position 0
      initial={{ opacity: 0, ...initial }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      transition={{ duration: 0.7, delay, ease: "easeOut" }}

      // On hover: lift the card upward slightly
      whileHover={{ y: -6, scale: 1.02 }}

      className="glass rounded-2xl p-4 flex items-start gap-3 cursor-default select-none"
      style={{ minWidth: "190px", maxWidth: "230px" }}
    >
      {/* Coloured icon bubble */}
      <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
        style={{ background: "rgba(20,184,166,0.15)", border: "1px solid rgba(20,184,166,0.3)" }}>
        {icon}
      </div>

      <div>
        <p className="text-xs font-semibold text-white leading-tight">{title}</p>
        <p className="text-xs mt-0.5 leading-snug" style={{ color: "var(--silver)" }}>{desc}</p>
      </div>
    </motion.div>
  );
}

/* ─────────────────────────────────────────────
   SUB-COMPONENT: AIOrb
   – Animated concentric glowing rings that
     represent the abstract AI entity.
   ───────────────────────────────────────────── */
function AIOrb() {
  return (
    // The outer wrapper floats up/down via CSS animate-float
    <div className="relative flex items-center justify-center animate-float"
      style={{ width: 200, height: 200 }}>

      {/* Outermost pulse ring – scale 1 → 1.15 and fade out repeatedly */}
      <div className="animate-pulse-ring absolute rounded-full"
        style={{
          width: 200, height: 200,
          background: "radial-gradient(circle, rgba(26,111,168,0.15), transparent 70%)",
          border: "1px solid rgba(26,111,168,0.2)"
        }} />

      {/* Second decorative orbit ring (slow rotation) */}
      <div className="animate-spin-slow absolute rounded-full"
        style={{
          width: 160, height: 160,
          border: "1px dashed rgba(20,184,166,0.35)"
        }} />

      {/* Third orbit (reverse, slower) */}
      <div className="animate-spin-slower absolute rounded-full"
        style={{
          width: 130, height: 130,
          border: "1px solid rgba(201,168,76,0.25)"
        }} />

      {/* Core glowing orb */}
      <div className="relative rounded-full flex items-center justify-center"
        style={{
          width: 90, height: 90,
          // Radial gradient gives the "glowing sphere" look
          background: "radial-gradient(circle at 35% 35%, #2196c4, #0a1628 80%)",
          boxShadow: "0 0 40px rgba(26,111,168,0.6), 0 0 80px rgba(20,184,166,0.2)",
        }}>
        {/* Sparkles icon centred in the orb */}
        <Sparkles size={32} style={{ color: "var(--teal)" }} />
      </div>

      {/* Floating data-point dots around the orb */}
      {[0, 60, 120, 180, 240, 300].map((deg, i) => (
        <div key={i}
          className="absolute rounded-full"
          style={{
            width: 6, height: 6,
            background: i % 2 === 0 ? "var(--teal)" : "var(--gold)",
            // Position each dot on a circle of radius 88px using polar → cartesian
            left: `calc(50% + ${Math.cos((deg * Math.PI) / 180) * 88}px - 3px)`,
            top: `calc(50% + ${Math.sin((deg * Math.PI) / 180) * 88}px - 3px)`,
            // Staggered pulse using animation-delay
            animation: `pulse 2s ease-in-out ${i * 0.3}s infinite alternate`,
            boxShadow: i % 2 === 0
              ? "0 0 8px var(--teal)"
              : "0 0 8px var(--gold)",
          }}
        />
      ))}
    </div>
  );
}

/* ─────────────────────────────────────────────
   SUB-COMPONENT: ThreeDCanvasPlaceholder
   – Left panel: contains the AIOrb + three
     floating hologram cards arranged around it.
     In a real app you'd swap this div for a
     <Canvas> (Three.js/Spline) component.
   ───────────────────────────────────────────── */
function ThreeDCanvasPlaceholder() {
  return (
    // motion.div: slides in from the left on mount
    <motion.div
      initial={{ opacity: 0, x: -60 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.9, ease: "easeOut" }}
      className="relative flex flex-col items-center justify-center"
      style={{ minHeight: 520 }}
    >
      {/* ── Ambient glow behind the orb ── */}
      <div className="absolute rounded-full pointer-events-none"
        style={{
          width: 350, height: 350,
          background: "radial-gradient(circle, rgba(26,111,168,0.12) 0%, transparent 70%)",
          top: "50%", left: "50%",
          transform: "translate(-50%,-50%)",
        }} />

      {/* ── Label above the orb ── */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.6 }}
        className="glass rounded-full px-4 py-1.5 flex items-center gap-2 mb-8 z-10"
      >
        <Sparkles size={13} style={{ color: "var(--teal)" }} />
        <span className="text-xs font-medium" style={{ color: "var(--teal)" }}>
          AI Career Intelligence Engine
        </span>
      </motion.div>

      {/* ── The central animated orb ── */}
      <AIOrb />

      {/* 
        ── Three hologram cards surrounding the orb ──
        Each card is a <FloatingHologram> with a different
        icon, text, animation delay, and slide direction.
      */}
      <div className="mt-8 flex flex-wrap gap-3 justify-center z-10">
        <FloatingHologram
          icon={<FileText size={16} style={{ color: "var(--teal)" }} />}
          title="AI Resume Builder"
          desc="Rewrites & tailors in real-time"
          delay={0.5}
          direction="left"
        />
        <FloatingHologram
          icon={<TrendingUp size={16} style={{ color: "var(--gold)" }} />}
          title="Application Tracker"
          desc="Kanban pipeline view"
          delay={0.7}
          direction="up"
        />
        <FloatingHologram
          icon={<Briefcase size={16} style={{ color: "#7dd3fc" }} />}
          title="Interview Coach"
          desc="AI feedback & scoring"
          delay={0.9}
          direction="right"
        />
      </div>

      {/* ── "Three.js / Spline" placeholder badge ── */}
      <div className="mt-8 text-center z-10">
        <span className="text-xs px-3 py-1 rounded-full"
          style={{
            background: "rgba(26,111,168,0.1)",
            border: "1px dashed rgba(26,111,168,0.3)",
            color: "var(--silver)",
          }}>
          🌐 Three.js / Spline 3D canvas goes here
        </span>
      </div>
    </motion.div>
  );
}

/* ─────────────────────────────────────────────
   SUB-COMPONENT: StatBadge
   – A small glassmorphism pill showing a KPI
     number and label.
   ───────────────────────────────────────────── */
function StatBadge({ value, label, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.5, ease: "backOut" }}
      className="glass rounded-2xl px-5 py-3 text-center"
    >
      {/* The big number */}
      <p className="text-2xl font-bold" style={{ color: "var(--teal)", fontFamily: "'Outfit', sans-serif" }}>
        {value}
      </p>
      {/* The label below */}
      <p className="text-xs mt-0.5" style={{ color: "var(--silver)" }}>{label}</p>
    </motion.div>
  );
}

/* ─────────────────────────────────────────────
   MAIN COMPONENT: HeroSection
   – Full-page hero with:
       Left  → 3D canvas placeholder + orb
       Right → headline, typewriter tagline, CTA
   ───────────────────────────────────────────── */
export default function HeroSection() {
  // useRef + useInView: animate right column only when it's in the viewport
  const rightRef = useRef(null);
  const isInView = useInView(rightRef, { once: true, margin: "-80px" });

  // Typewriter cycles through these role strings
  const roles = ["Resume Builder", "Job Tracker", "Interview Coach", "Career Co-Pilot"];
  const typedText = useTypewriter(roles);

  // Feature check-list shown below the headline
  const features = [
    "AI-tailored resumes for every job",
    "Real-time application pipeline",
    "Smart interview feedback",
    "100% free to get started",
  ];

  // Framer Motion: stagger children (features list) with a 0.1 s gap
  const listVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12 } },
  };
  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.5 } },
  };

  return (
    /* ── Page wrapper: full viewport height, dark navy background ── */
    <section
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: "linear-gradient(135deg, var(--navy) 0%, var(--navy-mid) 60%, #0d2840 100%)" }}
    >
      {/* ── Decorative background grid (CSS-only, purely visual) ── */}
      <div className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
               linear-gradient(rgba(26,111,168,0.07) 1px, transparent 1px),
               linear-gradient(90deg, rgba(26,111,168,0.07) 1px, transparent 1px)
             `,
          backgroundSize: "60px 60px",
        }} />

      {/* ── Top-left large ambient blur ── */}
      <div className="absolute -top-32 -left-32 rounded-full pointer-events-none"
        style={{
          width: 600, height: 600,
          background: "radial-gradient(circle, rgba(26,111,168,0.12) 0%, transparent 60%)",
          filter: "blur(60px)",
        }} />

      {/* ── Bottom-right ambient blur (gold tint) ── */}
      <div className="absolute -bottom-20 -right-20 rounded-full pointer-events-none"
        style={{
          width: 500, height: 500,
          background: "radial-gradient(circle, rgba(20,184,166,0.08) 0%, transparent 60%)",
          filter: "blur(60px)",
        }} />

      {/* ─────────────── MAIN CONTENT GRID ─────────────── */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 py-24
                      grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">

        {/* ══════ LEFT COLUMN – 3D Canvas ══════ */}
        <ThreeDCanvasPlaceholder />

        {/* ══════ RIGHT COLUMN – Text content ══════ */}
        <div ref={rightRef}>

          {/* ── "Powered by AI" pill badge ── */}
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 mb-6"
          >
            <Zap size={14} style={{ color: "var(--gold)" }} />
            <span className="text-xs font-semibold tracking-wide"
              style={{ color: "var(--gold)" }}>
              Powered by Trusted AI • Loved by 50 000+ job seekers
            </span>
          </motion.div>

          {/* ── Main headline ── */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-extrabold leading-tight mb-4"
            style={{
              fontFamily: "'Outfit', sans-serif",
              fontSize: "clamp(2rem, 4vw, 3.4rem)", // fluid font size
              color: "#f1f5f9",
            }}
          >
            Your AI Career Assistant:
            <br />
            {/* Gradient text on the key phrase */}
            <span style={{
              background: "linear-gradient(90deg, var(--cerulean), var(--teal))",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}>
              Create, Tailor, Apply
            </span>
            <br />
            & Land Your Dream Job
            <br />
            <span style={{ color: "var(--gold)" }}>Faster.</span>
          </motion.h1>

          {/* ── Typewriter tagline ── */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="text-base mb-2"
            style={{ color: "var(--silver)", fontFamily: "'Inter', sans-serif" }}
          >
            An all-in-one platform for the modern job seeker.
          </motion.p>

          {/* 
            Typewriter line: 
            - `typedText` is the partial string currently being typed
            - `typewriter` class adds the blinking cursor via CSS
          */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.4 }}
            className="text-lg font-semibold mb-8 typewriter inline-block pr-1"
            style={{ color: "var(--teal)", fontFamily: "'Outfit', sans-serif", minHeight: "1.8rem" }}
          >
            {typedText}
          </motion.p>

          {/* ── Feature check-list ── */}
          <motion.ul
            variants={listVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="space-y-2.5 mb-10"
          >
            {features.map((feat) => (
              <motion.li key={feat} variants={itemVariants}
                className="flex items-center gap-2.5 text-sm"
                style={{ color: "#cbd5e1" }}>
                {/* Animated check icon */}
                <CheckCircle2 size={16} style={{ color: "var(--teal)", flexShrink: 0 }} />
                {feat}
              </motion.li>
            ))}
          </motion.ul>

          {/* ── CTA button row ── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="flex flex-wrap gap-4 items-center"
          >
            {/* PRIMARY: shimmer gradient button */}
            <button
              className="btn-shimmer flex items-center gap-2 px-8 py-4 rounded-2xl
                         text-white font-bold text-base tracking-wide
                         shadow-lg transition-all duration-300
                         hover:shadow-teal-500/30 hover:scale-105 active:scale-95"
              style={{ boxShadow: "0 0 30px rgba(20,184,166,0.25)" }}
            >
              Get Started for Free
              <ArrowRight size={18} />
            </button>

            {/* SECONDARY: ghost button */}
            <button
              className="flex items-center gap-2 px-7 py-4 rounded-2xl font-semibold text-sm
                         transition-all duration-300 hover:scale-105 active:scale-95"
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.12)",
                color: "#94a3b8",
              }}
            >
              See How It Works
            </button>
          </motion.div>

          {/* ── Stats row ── */}
          <div className="flex flex-wrap gap-4 mt-10">
            <StatBadge value="98%" label="Resume match rate" delay={0.8} />
            <StatBadge value="3×" label="More interviews" delay={0.95} />
            <StatBadge value="50K+" label="Careers accelerated" delay={1.1} />
          </div>
        </div>
        {/* END right column */}
      </div>
    </section>
  );
}
