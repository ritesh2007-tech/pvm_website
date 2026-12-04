"use client";

import Image from "next/image";
import { Sora, Comfortaa } from "next/font/google";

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

// Update these paths to wherever your logo files live
const LOGOS = [
  { src: "/images/logos/pvmlogo.webp", alt: "PVM School logo" },
  { src: "/images/logos/cbse.webp", alt: "CBSE logo" },
];

export default function HeroSection() {
  return (
    <section
      className={`${sora.variable} ${comfortaa.variable} w-full bg-white px-2 sm:px-6 sm:py-6 md:px-8 md:py-8 lg:px-5 lg:py-0`}
    >
      <div className="relative h-[75vh] min-h-[500px] w-full overflow-hidden rounded-b-3xl">
        {/* Background Video */}
        <video
          className="absolute inset-0 h-full w-full object-cover"
          poster="/images/poster/curriculum.webp"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        >
          <source src="/images/poster/curriculum2.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/50" />

        {/* Content */}
        <div className="relative z-10 flex h-full items-center justify-center">
          <div className="max-w-3xl px-6 pb-8 text-left sm:px-10 sm:pb-12 md:px-14 md:pb-14 lg:px-16 lg:pb-16">
            {/* Logos + Heading on one line (never wraps) */}
            <div className="flex flex-nowrap items-center gap-3 whitespace-nowrap sm:gap-4 lg:gap-5">
              {/* Overlapping logos */}
              <div className="flex shrink-0 items-center -space-x-3 sm:-space-x-4 lg:-space-x-6">
                {LOGOS.map((logo, i) => (
                  <div
                    key={logo.src}
                    style={{ zIndex: LOGOS.length - i }}
                    className="
                      relative
                      h-11
                      w-11
                      shrink-0
                      overflow-hidden
                      rounded-full
                      bg-white
                      p-1
                      shadow-lg
                      ring-2
                      ring-white/70
                      sm:h-12
                      sm:w-12
                      md:h-16
                      md:w-16
                      lg:h-20
                      lg:w-20
                      lg:p-1.5
                    "
                  >
                    <Image
                      src={logo.src}
                      alt={logo.alt}
                      width={96}
                      height={96}
                      priority
                      className="h-full w-full object-contain"
                    />
                  </div>
                ))}
              </div>

              <h1 className="font-[family-name:var(--font-sora)] text-4xl font-light tracking-tight text-white sm:text-5xl md:text-6xl lg:text-8xl">
                Curriculum
              </h1>
            </div>

            <p className="mt-4 max-w-2xl font-[family-name:var(--font-comfortaa)] text-sm leading-relaxed text-white/80 sm:text-base md:mt-6 md:text-lg">
              PVM is an affiliated school to CBSE and follows NCERT Syllabus.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}