// FeaturesSection.jsx
// ─────────────────────────────────────────────────────────────────
// A modular "Features" section rendered directly below the Hero.
// It maps over a data array and produces four 3D glassmorphic cards.
// Dependencies: framer-motion (already installed), lucide-react.
// ─────────────────────────────────────────────────────────────────

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  FileText,    // 📄  Resume Builder icon
  ScanLine,    // 🔍  ATS Scanner icon
  LayoutDashboard, // 🗂  Job Pipeline / Kanban icon
  MessageSquare,   // 🎤  Interview Prep icon
  Sparkles,    // ✨  used inside icon bubbles for flair
} from "lucide-react";

/* ─────────────────────────────────────────────────────────────────
   DATA LAYER: featureData
   ─────────────────────────────────────────────────────────────────
   Each object in the array represents one feature card.
   Fields:
     id        – unique key for React's list rendering
     icon      – a Lucide React component (the main icon)
     accent    – the CSS color used for icon glow & borders
     label     – small eyebrow text above the title (e.g. "RESUME AI")
     title     – bold card heading
     desc      – two-sentence description
     badge     – small floating pill badge shown on the card
     particles – number of floating dot particles to render
   ───────────────────────────────────────────────────────────────── */
const featureData = [
  {
    id: 1,
    icon: FileText,
    accent: "#14b8a6",           // teal
    label: "RESUME AI",
    title: "Smart Resume Engine",
    desc:
      "Our AI deeply analyzes each job description and rewrites your resume in real-time — optimizing keywords, structure, and impact statements so every application feels tailor-made.",
    badge: "Rewrites in < 30 s",
    particles: 6,
  },
  {
    id: 2,
    icon: ScanLine,
    accent: "#22c55e",           // emerald / green (radar feel)
    label: "ATS INTELLIGENCE",
    title: "Instant ATS Scan",
    desc:
      "Paste any job post and receive an instant ATS compatibility score with a detailed keyword gap analysis — so you always know exactly how to beat the bots.",
    badge: "85% Match Score",
    particles: 5,
  },
  {
    id: 3,
    icon: LayoutDashboard,
    accent: "#3b82f6",           // blue (pipeline / data)
    label: "JOB PIPELINE",
    title: "Smart Job Pipeline",
    desc:
      "A kinetic Kanban board tracks every application across stages — Applied, Interview, Offer — with smart reminders and analytics to keep your search moving forward.",
    badge: "Live Kanban View",
    particles: 7,
  },
  {
    id: 4,
    icon: MessageSquare,
    accent: "#a78bfa",           // violet (communication)
    label: "INTERVIEW AI",
    title: "Virtual Mock Interviews",
    desc:
      "Practice with an AI that asks real behavioral and technical questions, then delivers instant feedback on your answers, confidence score, and personalized coaching tips.",
    badge: "Real-time Feedback",
    particles: 6,
  },
];

/* ─────────────────────────────────────────────────────────────────
   SUB-COMPONENT: ParticleDots
   ─────────────────────────────────────────────────────────────────
   Renders `count` small dots scattered randomly inside a card.
   These use CSS animation with staggered delays to create a subtle
   "data particles drifting" effect purely via CSS — no JS loop.

   Props:
     count  – number of dots to show
     color  – the color of each dot (matches the card's accent)
   ───────────────────────────────────────────────────────────────── */
function ParticleDots({ count, color }) {
  // Array.from({ length: count }) creates an array of `count` slots
  // so we can map over it to render that many dots.
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <span
          key={i}
          // Each dot is absolutely positioned; "pointer-events-none" means
          // it doesn't block clicks or hover on the card.
          className="absolute rounded-full pointer-events-none"
          style={{
            width: 4,
            height: 4,
            background: color,
            // Scatter dots at pseudo-random positions using modulo math.
            // (i * 37 + 15) % 90 spreads them across 0–90% of the width.
            left: `${(i * 37 + 15) % 90}%`,
            top: `${(i * 53 + 10) % 80}%`,
            opacity: 0.5,
            // Each dot drifts upward with a staggered animation delay:
            // "particle-drift" is the keyframe we define in index.css
            animation: `particle-drift 3s ease-in-out ${i * 0.4}s infinite alternate`,
            boxShadow: `0 0 6px ${color}`,
          }}
        />
      ))}
    </>
  );
}

/* ─────────────────────────────────────────────────────────────────
   SUB-COMPONENT: IconDisplay
   ─────────────────────────────────────────────────────────────────
   Renders the feature's large icon inside a glowing orb container.
   The outer ring slowly rotates (reusing animate-spin-slow from CSS).
   A Sparkles decoration sits at the top-right corner.

   Props:
     IconComponent – the Lucide icon component to render
     accent        – color for glow and ring tint
   ───────────────────────────────────────────────────────────────── */
function IconDisplay({ IconComponent, accent }) {
  return (
    // Relative wrapper so the decorative ring and sparkle can be
    // positioned relative to the orb.
    <div className="relative flex items-center justify-center" style={{ width: 72, height: 72 }}>

      {/* ── Rotating outer ring ── */}
      {/* This ring uses the same animate-spin-slow class already defined
          in index.css so it slowly rotates continuously. */}
      <div
        className="animate-spin-slow absolute rounded-full"
        style={{
          width: 72,
          height: 72,
          border: `1px dashed ${accent}55`, // 55 = 33% opacity hex suffix
        }}
      />

      {/* ── The filled icon orb ── */}
      <div
        className="relative rounded-2xl flex items-center justify-center"
        style={{
          width: 54,
          height: 54,
          // Semi-transparent fill tinted with the accent colour
          background: `${accent}18`,           // 18 = ~10% opacity
          border: `1px solid ${accent}40`,     // 40 = ~25% opacity
          // Multi-layered box-shadow creates the 3D glow effect
          boxShadow: `0 0 20px ${accent}30, inset 0 1px 0 ${accent}20`,
        }}
      >
        {/* Render the Lucide icon, sized 26×26, in the accent color */}
        <IconComponent size={26} color={accent} />
      </div>

      {/* ── Small Sparkles in top-right corner ── */}
      {/* Absolutely placed at top-right with a slight overflow */}
      <Sparkles
        size={12}
        color={accent}
        className="absolute"
        style={{ top: -2, right: -2, opacity: 0.8 }}
      />
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────
   SUB-COMPONENT: FeatureCard
   ─────────────────────────────────────────────────────────────────
   One glassmorphic 3D-style feature card.

   Props:
     feature – one object from featureData (see above)
     index   – position in the array, used to calculate animation delay
   ───────────────────────────────────────────────────────────────── */
function FeatureCard({ feature, index }) {
  const { icon: IconComponent, accent, label, title, desc, badge, particles } = feature;

  return (
    // motion.div handles the entrance animation:
    //   • Starts: invisible, shifted 40px down
    //   • Ends:   fully visible, in natural position
    //   • Delay staggered so cards appear one-by-one (0.1 s per card)
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      // Each subsequent card delays a little more: 0.1, 0.2, 0.3, 0.4 s
      transition={{ duration: 0.6, delay: index * 0.12, ease: "easeOut" }}

      // On hover: card lifts upward and scales up slightly.
      // transition inside whileHover controls the hover animation speed.
      whileHover={{ y: -10, scale: 1.025, transition: { duration: 0.25 } }}

      // Tailwind classes for the card shell:
      //   relative        – so absolute children (particles, badges) work
      //   rounded-3xl     – very rounded corners for modern look
      //   p-7             – inner padding
      //   cursor-default  – normal cursor (not a pointer)
      //   overflow-hidden – clips particles that drift near the edge
      //   flex flex-col   – stack content top-to-bottom
      //   h-full          – makes all cards equal height inside CSS Grid
      className="relative rounded-3xl p-7 cursor-default overflow-hidden flex flex-col h-full group"
      style={{
        // ── Glassmorphic background ──
        // bg-white/5 equivalent: very slightly white (5% opacity)
        background: "rgba(255, 255, 255, 0.04)",

        // ── Subtle border on all sides ──
        // border-white/10 equivalent: white at 10% opacity
        border: "1px solid rgba(255, 255, 255, 0.09)",

        // ── Backdrop blur: the "frosted glass" look ──
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",         // Safari support

        // ── shadow-xl equivalent + colored glow ──
        // First shadow is the standard deep shadow for 3D lift illusion.
        // Second shadow is a soft-colored glow tinted with accent.
        boxShadow: `0 25px 50px rgba(0,0,0,0.5), 0 0 40px ${accent}12`,

        // ── Top highlight line ──
        // A subtle 1-px gradient line along the top edge makes the card
        // look like light is reflecting off a glass panel's top rim.
        borderTop: `1px solid ${accent}30`,
      }}
    >
      {/* ── Drifting particle dots (decorative background) ── */}
      <ParticleDots count={particles} color={accent} />

      {/* ── Top ambient glow blob ── */}
      {/* A blurred circle centered at the top of the card that emits the
          accent color softly. pointer-events-none so it doesn't interfere. */}
      <div
        className="absolute -top-10 left-1/2 -translate-x-1/2 rounded-full pointer-events-none"
        style={{
          width: 160,
          height: 160,
          background: `radial-gradient(circle, ${accent}18 0%, transparent 70%)`,
          filter: "blur(20px)",
        }}
      />

      {/* ── Content area (z-10 to sit above particles) ── */}
      <div className="relative z-10 flex flex-col gap-5 flex-1">

        {/* ── Row 1: Icon + Label ── */}
        <div className="flex items-center justify-between">
          <IconDisplay IconComponent={IconComponent} accent={accent} />

          {/* Eyebrow label pill — small tag above the title */}
          {/* font-mono gives it a "code / tech" feel */}
          <span
            className="text-[10px] font-mono font-semibold tracking-widest px-3 py-1 rounded-full"
            style={{
              background: `${accent}18`,
              color: accent,
              border: `1px solid ${accent}30`,
            }}
          >
            {label}
          </span>
        </div>

        {/* ── Row 2: Title ── */}
        {/* clamp ensures the title stays readable at any screen width */}
        <h3
          className="font-bold leading-tight"
          style={{
            fontFamily: "'Outfit', sans-serif",
            fontSize: "clamp(1.05rem, 1.5vw, 1.25rem)",
            color: "#f1f5f9",          // near-white
          }}
        >
          {title}
        </h3>

        {/* ── Row 3: Description ── */}
        <p
          className="text-sm leading-relaxed flex-1"
          style={{
            color: "#94a3b8",          // var(--silver)
            fontFamily: "'Inter', sans-serif",
          }}
        >
          {desc}
        </p>

        {/* ── Row 4: Badge pill at the bottom ── */}
        {/* This sits at the card's bottom since the card is flex-col and
            the <p> above has flex-1 (takes remaining space). */}
        <div className="flex items-center gap-2 mt-auto pt-2">
          {/* Small colored dot indicator — like a status dot */}
          <span
            className="w-2 h-2 rounded-full animate-pulse"
            style={{ background: accent, boxShadow: `0 0 8px ${accent}` }}
          />
          {/* Badge text */}
          <span
            className="text-xs font-semibold"
            style={{ color: accent }}
          >
            {badge}
          </span>
        </div>
      </div>

      {/* ── Hover glow overlay ── */}
      {/* Appears only on hover via group-hover: this is an invisible overlay
          that glows with the accent color when the user mouses over the card.
          opacity-0 by default → opacity-100 on group hover. */}
      <div
        className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-300"
        style={{
          background: `radial-gradient(circle at 50% 0%, ${accent}10 0%, transparent 60%)`,
        }}
      />
    </motion.div>
  );
}

/* ─────────────────────────────────────────────────────────────────
   MAIN EXPORT: FeaturesSection
   ─────────────────────────────────────────────────────────────────
   The outermost wrapper that:
     1. Shows a section header (eyebrow + title + subtitle)
     2. Maps featureData → <FeatureCard> inside a CSS Grid
   ───────────────────────────────────────────────────────────────── */
export default function FeaturesSection() {
  // useRef attaches to the <section> DOM node.
  const sectionRef = useRef(null);

  // useInView fires the animations ONLY when the section enters the
  // viewport — this is great for UX: the user sees the animation
  // as they scroll down rather than all at once on page load.
  // once: true means it only fires once (doesn't re-animate on scroll-up).
  // margin: "-80px" means the trigger fires 80px before the top edge
  // of the section actually hits the top of the viewport.
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <section
      ref={sectionRef}
      // min-h-screen: at least full viewport height
      // relative: needed for absolute-positioned decorative elements
      // overflow-hidden: clips the decorative blobs at edges
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden py-24 px-6"
      style={{
        // Continuation of the Hero's gradient so sections feel seamless
        background: "linear-gradient(180deg, #0d1f3c 0%, #0a1628 50%, #0b1a30 100%)",
      }}
    >

      {/* ── Decorative background grid (matches Hero) ── */}
      {/* Same subtle blue gridlines as in HeroSection for visual continuity */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(26,111,168,0.06) 1px, transparent 1px),
            linear-gradient(90deg, rgba(26,111,168,0.06) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />

      {/* ── Top ambient glow (center-top of section) ── */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 pointer-events-none"
        style={{
          width: 700,
          height: 400,
          background: "radial-gradient(ellipse at center top, rgba(26,111,168,0.14) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />

      {/* ── Bottom ambient gold glow ── */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 pointer-events-none"
        style={{
          width: 500,
          height: 300,
          background: "radial-gradient(ellipse at center bottom, rgba(20,184,166,0.08) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />

      {/* ─────────── CONTENT WRAPPER ─────────── */}
      {/* max-w-7xl caps width on ultra-wide screens; z-10 sits above blobs */}
      <div className="relative z-10 w-full max-w-7xl mx-auto">

        {/* ══════════════ SECTION HEADER ══════════════ */}
        <motion.div
          // The header animates in from below when the section enters view
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="text-center mb-16"
        >

          {/* Eyebrow pill — small labelled badge above the heading */}
          <div className="inline-flex items-center gap-2 glass rounded-full px-5 py-2 mb-6">
            {/* Sparkles icon on the left of the pill */}
            <Sparkles size={14} style={{ color: "var(--teal)" }} />
            <span
              className="text-xs font-semibold tracking-widest uppercase"
              style={{ color: "var(--teal)" }}
            >
              Everything You Need to Land the Job
            </span>
          </div>

          {/* Main section heading */}
          <h2
            className="font-extrabold leading-tight mb-5"
            style={{
              fontFamily: "'Outfit', sans-serif",
              // clamp: scales between 2rem (small screens) and 3rem (large)
              fontSize: "clamp(2rem, 4vw, 3rem)",
              color: "#f1f5f9",
            }}
          >
            Four Powerful Tools.{" "}
            {/* Gradient span for the highlighted phrase */}
            <span
              style={{
                background: "linear-gradient(90deg, var(--cerulean), var(--teal))",
                // WebkitBackgroundClip clips the gradient to the text shape
                WebkitBackgroundClip: "text",
                // WebkitTextFillColor transparent makes the gradient show
                WebkitTextFillColor: "transparent",
              }}
            >
              One Unified Platform.
            </span>
          </h2>

          {/* Subtitle paragraph */}
          <p
            className="text-base max-w-2xl mx-auto leading-relaxed"
            style={{
              color: "var(--silver)",
              fontFamily: "'Inter', sans-serif",
            }}
          >
            From crafting the perfect resume to acing your interview — our AI-powered
            suite handles every step of your job search with intelligent automation.
          </p>
        </motion.div>

        {/* ══════════════ CARDS GRID ══════════════ */}
        {/*
          CSS Grid layout:
            • 1 column on mobile
            • 2 columns on medium screens (md:)
            • 4 columns on large screens (lg:) — all four cards in one row

          gap-6: 24px gutters between cards
          items-stretch: all cards in a row grow to the same height
        */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {featureData.map((feature, index) => (
            // key prop is required by React for list rendering efficiency
            <FeatureCard key={feature.id} feature={feature} index={index} />
          ))}
        </div>

        {/* ══════════════ BOTTOM CONNECTOR LINE ══════════════ */}
        {/*
          A decorative horizontal gradient line below the cards.
          It acts as a visual "floor" for the section and a smooth
          separator between FeaturesSection and the next section.
        */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={isInView ? { opacity: 1, scaleX: 1 } : {}}
          transition={{ delay: 0.7, duration: 0.8, ease: "easeOut" }}
          className="mt-16 mx-auto"
          style={{
            height: 1,
            maxWidth: 600,
            // Gradient fades in from transparent edges to a teal centre
            background: "linear-gradient(90deg, transparent, var(--teal), transparent)",
            transformOrigin: "center",   // scale from centre outward
          }}
        />

        {/* Caption below the line */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 1, duration: 0.5 }}
          className="text-center text-xs mt-4"
          style={{ color: "rgba(148,163,184,0.5)", fontFamily: "'Inter', sans-serif" }}
        >
          Powered by advanced language models · Zero data sharing · Always improving
        </motion.p>

      </div>
    </section>
  );
}
