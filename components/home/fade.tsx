"use client";

import { useEffect, useRef, useState } from "react";
import { Montserrat, DM_Sans } from "next/font/google";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useAnimationFrame,
  useReducedMotion,
} from "framer-motion";
import Image from "next/image";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["600", "700", "800", "900"],
  variable: "--font-montserrat",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-dm-sans",
});

const achievements = [
  { src: "/images/achievements/sa6.jpeg", alt: "Student achievement 1" },
  { src: "/images/achievements/sa2.jpeg", alt: "Student achievement 2" },
  { src: "/images/achievements/sa3.jpeg", alt: "Student achievement 3" },
  { src: "/images/achievements/sa4.jpeg", alt: "Student achievement 4" },
  { src: "/images/achievements/sa5.jpeg", alt: "Student achievement 5" },
];

/* ---------- Carousel tuning ---------- */
const SPEED = 45; // pixels per second
const MAX_ROTATE = 16; // degrees of tilt at the edges of the arc
const MAX_ARC_DEPTH = 70; // how far (px) edge cards drop below the centre card

// Wraps a value into the range [-length/2, length/2) so cards loop seamlessly
function wrap(value: number, length: number) {
  const half = length / 2;
  return ((((value + half) % length) + length) % length) - half;
}

function ArcCard({
  item,
  index,
  offset,
  spacing,
  trackLength,
  halfWidth,
  arcDepth,
  cardW,
  cardH,
}: {
  item: (typeof achievements)[number];
  index: number;
  offset: ReturnType<typeof useMotionValue<number>>;
  spacing: number;
  trackLength: number;
  halfWidth: number;
  arcDepth: number;
  cardW: number;
  cardH: number;
}) {
  // Horizontal position of this card relative to the centre
  const x = useTransform(offset, (o) => wrap(index * spacing - o, trackLength));

  // Normalised position: 0 = centre, ±1 = edges of the container
  const n = useTransform(x, (v) => Math.max(-1.3, Math.min(1.3, v / halfWidth)));

  // Curve: tilt outward, drop down and shrink toward the edges
  const rotate = useTransform(n, (v) => v * MAX_ROTATE);
  const y = useTransform(n, (v) => v * v * arcDepth);
  const scale = useTransform(n, (v) => 1 - 0.18 * v * v);
  const zIndex = useTransform(n, (v) => Math.round(100 - Math.abs(v) * 50));

  return (
    <motion.div
      style={{
        x,
        y,
        rotate,
        scale,
        zIndex,
        width: cardW,
        height: cardH,
        marginLeft: -cardW / 2,
        marginTop: -cardH / 2,
      }}
      className="group absolute left-1/2 top-1/2 overflow-hidden rounded-xl border border-white/30 shadow-2xl will-change-transform sm:rounded-2xl"
    >
      <Image
        src={item.src}
        alt={item.alt}
        fill
        sizes={`${Math.round(cardW)}px`}
        className="object-cover transition-transform duration-700 group-hover:scale-110"
      />
    </motion.div>
  );
}

function CurvedCarousel({ items }: { items: typeof achievements }) {
  const containerRef = useRef(null);
  const [width, setWidth] = useState(1000);
  const offset = useMotionValue(0);
  const paused = useRef(false);
  const reduceMotion = useReducedMotion();

  // Track container width so the carousel stays responsive
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const cardW = Math.min(400, Math.max(200, width * 0.3));
  const cardH = cardW / 1.45;
  const spacing = cardW * 1.05;
  const arcDepth = Math.min(MAX_ARC_DEPTH, width * 0.08);

  // Repeat the images enough times to fill the width with no gaps while looping
  const repeats = Math.max(
    2,
    Math.ceil((width + spacing * 4) / (items.length * spacing))
  );
  const slots = Array.from(
    { length: items.length * repeats },
    (_, i) => items[i % items.length]
  );
  const trackLength = slots.length * spacing;

  // Continuous auto-scroll (pauses on hover/touch and for reduced-motion users)
  useAnimationFrame((_, delta) => {
    if (paused.current || reduceMotion) return;
    offset.set((offset.get() + (SPEED * delta) / 1000) % trackLength);
  });

  const fadeEdges =
    "";

  return (
    <motion.div
      ref={containerRef}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.9, ease: "easeOut" }}
      onMouseEnter={() => (paused.current = true)}
      onMouseLeave={() => (paused.current = false)}
      onTouchStart={() => (paused.current = true)}
      onTouchEnd={() => (paused.current = false)}
      style={{ maskImage: fadeEdges, WebkitMaskImage: fadeEdges }}
      className="relative mt-10 h-64 w-full max-w-6xl sm:mt-14 sm:h-80 md:h-96"
    >
      {slots.map((item, i) => (
        <ArcCard
          key={i}
          item={item}
          index={i}
          offset={offset}
          spacing={spacing}
          trackLength={trackLength}
          halfWidth={width / 2}
          arcDepth={arcDepth}
          cardW={cardW}
          cardH={cardH}
        />
      ))}
    </motion.div>
  );
}

export default function DarkScrollSection() {
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  // Expanding black reveal
  const clipPath = useTransform(
    scrollYProgress,
    [0, 0.45, 0.85, 1],
    [
      "circle(0% at 50% 50%)",
      "circle(100% at 50% 50%)",
      "circle(150% at 50% 50%)",
      "circle(200% at 50% 50%)",
    ]
  );
  const textColor = useTransform(scrollYProgress, [0, 0.45], ["#000000", "#ffffff"]);

  return (
    <section
      ref={sectionRef}
      className={`${montserrat.variable} ${dmSans.variable} relative h-[350vh] bg-black`}
    >
      <div className="sticky top-0 h-screen overflow-hidden bg-white">
        {/* Expanding Black Background */}
        <motion.div
          style={{ clipPath }}
          className="pointer-events-none absolute inset-0 bg-black"
        />

        {/* Student Achievements Content */}
        <div className="relative z-10 flex h-full flex-col items-center justify-center px-5 text-center text-white">
          {/* Heading */}
          <motion.h2
            style={{ color: textColor }}
            className="font-[family-name:var(--font-montserrat)] text-4xl font-extrabold tracking-[-0.045em] sm:text-5xl md:text-7xl lg:text-8xl"
          >
            Student Achievements
          </motion.h2>

          {/* Curved, auto-scrolling carousel */}
          <CurvedCarousel items={achievements} />

          {/* Description */}
          <motion.p
            style={{ color: textColor }}
            className="mt-6 max-w-2xl font-[family-name:var(--font-dm-sans)] text-sm font-normal leading-8 tracking-wide sm:mt-8 sm:text-base md:text-lg"
          >
            Celebrating the talent, dedication and excellence of our students.
            <br className="hidden sm:block" />
            Every achievement reflects their hard work, passion and determination.
          </motion.p>
        </div>
      </div>
    </section>
  );
}