"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Fraunces, Instrument_Sans, Sora } from "@/lib/fontsource";

// Fraunces: a warm, editorial display serif with real optical personality —
// the kind of face you see on Awwards-style storytelling sites.
// Instrument Sans: a quiet, humanist sans for supporting copy.
const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

const instrument = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});
const sora = Sora({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export default function CommunityOutreachHero() {
  return (
    /* Outer section: white space on the left and right */
    <section className="w-full bg-white px-2 sm:px-6 md:px-8 lg:px-5">
      {/* Inner hero box with rounded bottom corners */}
      <div className="relative h-[75vh] min-h-[600px] w-full overflow-hidden rounded-b-3xl lg:rounded-b-[40px]">
        {/* Background image */}
        <Image
          src="/images/CopImages/cop25.jpeg"
          alt="Colourful painted hands raised together, symbolising the community outreach programme"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />

        {/* Overlay for legibility */}
        <div className="absolute inset-0 bg-black/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-black/30" />

        {/* Centered content */}
        <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="max-w-2xl"
          >
            <h1
              className={`${sora.className} text-5xl text-white md:text-6xl lg:text-5xl`}
            >
              Community{" "}
              <span className="font-normal italic text-orange-500">Outreach</span>{" "}
              Programmes
            </h1>

            <p
              className={`${instrument.className} mx-auto mt-8 text-base leading-relaxed text-white/75 md:text-lg`}
            >
              Students of Class IX to XII are involved in the Community
              Outreach Programme as the school believes that this is the
              right age to empower them with a deeper understanding of
              responsibility and service.
            </p>

            {/* Highlight Quote */}
            {/* <div className="mt-10 inline-block border-t border-white/30 pt-6">
              <p
                className={`${fraunces.className} text-xl italic leading-relaxed text-white md:text-2xl`}
              >
                Catch them Young
              </p>
              <p
                className={`${instrument.className} mx-auto mt-2 max-w-sm text-sm leading-relaxed text-white/60`}
              >
                Encouraging students to understand their responsibilities
                while becoming active and compassionate members of society.
              </p>
            </div> */}
          </motion.div>
        </div>
      </div>
    </section>
  );
}