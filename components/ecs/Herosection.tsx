"use client";

import { Sora, Comfortaa } from "@/lib/fontsource";

const sora = Sora({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sora",
});

const comfortaa = Comfortaa({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-comfortaa",
});

export default function HeroSection() {
  return (
    <section
      className={`${sora.variable} ${comfortaa.variable} w-full bg-white px-2 sm:px-6 sm:py-6 md:px-8 md:py-8 lg:px-5 lg:py-0`}
    >
      <div className="relative h-[75vh] min-h-[500px] w-full overflow-hidden rounded-b-3xl">
        {/* Background Video */}
        <video
          className="absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        >
          <source src="/videos/sports.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/50" />

        {/* Content - Bottom Left */}
        <div className="relative z-10 flex h-full text-center items-center justify-center">
          <div className="px-5">
            <h1
              className="font-[family-name:var(--font-sora)] text-3xl font-light tracking-tight text-white sm:text-4xl md:text-5xl lg:text-6xl"
            >
              Extra Curricular & Sports Coaching
            </h1>

            <p
              className="mt-4 font-[family-name:var(--font-comfortaa)] text-sm leading-relaxed text-white/80 sm:text-base md:mt-6 md:text-lg text-center"
            >
              Students participate in various sports activities that promote
              teamwork and discipline.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}