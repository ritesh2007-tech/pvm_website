"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Fraunces, Instrument_Sans } from "@/lib/fontsource";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

const instrument = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const outreachOtherImages = [
  "/images/CopImages/cop24.jpeg",
  "/images/CopImages/cop25.jpeg",
  "/images/CopImages/cop26.jpeg",
  "/images/CopImages/cop27.jpeg",
  "/images/CopImages/cop5.jpeg",
  "/images/CopImages/cop6.jpeg",
  "/images/CopImages/cop8.jpeg",
  "/images/CopImages/cop10.jpeg",
  "/images/CopImages/cop13.jpeg",
  "/images/CopImages/cop14.jpeg",
  "/images/CopImages/cop15.jpeg",
  "/images/CopImages/cop16.jpeg",
  "/images/CopImages/cop17.jpeg",
  "/images/CopImages/cop18.jpeg",
  "/images/CopImages/cop19.jpeg",
  "/images/CopImages/cop20.jpeg",
  "/images/CopImages/cop21.jpeg",
  "/images/CopImages/cop22.jpeg",
  "/images/CopImages/cop23.jpeg",
];

// Alternating tall / short shapes create the Pinterest-style stagger.
// Change or reorder these to adjust the rhythm.
const RATIOS = [
  "aspect-[3/4]", // tall
  "aspect-[4/3]", // short
  "aspect-[4/5]", // tall
  "aspect-square", // medium
  "aspect-[3/4]", // tall
  "aspect-[5/4]", // short
];

export default function CommunityOutreachContent() {
  return (
    <section className="relative overflow-hidden bg-white px-6 pb-24 md:px-16 md:pb-32">
      <div className="mx-auto max-w-7xl">
        {/* Statement */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="flex flex-col gap-6 border-t border-black/10 pt-8 md:flex-row md:items-end md:justify-between"
        >
          <p
            className={`${fraunces.className} max-w-2xl text-2xl leading-snug text-black md:text-3xl`}
          >
            Building responsible citizens through{" "}
            <span className="italic text-black/45">meaningful action.</span>
          </p>

          <p
            className={`${instrument.className} max-w-sm text-sm leading-relaxed text-black/45`}
          >
            Community engagement gives students an opportunity to learn,
            contribute and understand the importance of responsibility
            beyond the school environment.
          </p>
        </motion.div>

        {/* Masonry Photo Grid */}
        <div className="mt-14 columns-2 gap-3 md:columns-3 md:gap-4">
          {outreachOtherImages.map((image, index) => (
            <motion.div
              key={image}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
              className={`group relative mb-3 w-full break-inside-avoid overflow-hidden rounded-[10px] bg-black md:mb-4 ${
                RATIOS[index % RATIOS.length]
              }`}
            >
              <Image
                src={image}
                alt={`Community Outreach Programme ${index + 1}`}
                fill
                sizes="(max-width: 768px) 50vw, 33vw"
                className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}