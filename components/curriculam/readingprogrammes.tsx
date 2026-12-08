"use client";

import Image from "next/image";
import { Comfortaa, Space_Grotesk } from "@/lib/fontsource";
import { useEffect, useState } from "react";

const comfortaa = Comfortaa({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const LAST_WORDS = ["OFFERED", "AVAILABLE", "ENRICHED"];

const WORD_COLORS = ["text-orange-700", "text-[#8B5CF6]", "text-[#0F766E]"];

interface ReadingProgram {
  logo: string;
  title: string;
  className: string;
  description: string;
  functionName: string;
  bgImage?: string;
}

const READING_PROGRAMS: ReadingProgram[] = [
  {
    logo: "/images/logos/karadi_path.png",
    title: "KARADI PATH",
    className: "CLASSES I TO IV",
    description:
      "A story-led reading program designed to build vocabulary, listening skills and reading confidence.",
    functionName: "Reading Program Offered",
    bgImage: "/images/curriculum/karadi_path.jpeg",
  },
  {
    logo: "/images/logos/scholastic.webp",
    title: "SCHOLASTIC SHORT READS",
    className: "Classes V & VI",
    description:
      "Engaging short reads that encourage independent reading and strengthen comprehension skills.",
    functionName: "Reading Program Offered",
    bgImage: "/images/curriculum/shortreads.png",
  },
  {
    logo: "/images/logos/scholastic.webp",
    title: "SCHOLASTIC LONG READY",
    className: "Classes VII & VIII",
    description:
      "Students respond to their reading by writing reviews, enhancing comprehension and writing skills.",
    functionName: "Reading Program Offered",
    bgImage: "/images/sr.png",
  },
  {
    logo: "/images/logos/nie.png",
    title: "NEWSPAPER IN EDUCATION - PATTAM AND TIMES OF INDIA",
    className: "Classes V & VI",
    description:
      "Editions of Dinamalar Pattam and Times of India are provided to students to use print and digital newspapers as a living textbook.",
    functionName: "Reading Program Offered",
    bgImage: "/images/pattam.JPG",
  },
];

export default function ReadingProgramCards() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % LAST_WORDS.length);
    }, 2200);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="w-full bg-white px-5 py-16 sm:px-8 md:px-12 lg:px-16 xl:px-20">
      {/* Main Title */}
      <div className="mb-12 text-center md:mb-16">
        <h1
          className={`${spaceGrotesk.className} text-4xl font-light tracking-[-3px] text-black sm:text-5xl md:text-6xl lg:text-5xl`}
        >
          READING PROGRAMS{" "}
          <span className="relative inline-block overflow-hidden align-bottom">
            <span
              key={index}
              className={`inline-block ${WORD_COLORS[index]} animate-[wordSlideUp_0.7s_ease-in-out]`}
            >
              {LAST_WORDS[index]}
            </span>
          </span>
        </h1>
      </div>

      {/* Alternating Rows */}
      <div className="mx-auto flex w-full max-w-7xl flex-col">
        {READING_PROGRAMS.map((program, i) => (
          <ReadingProgramCard
            key={`${program.title}-${i}`}
            program={program}
            number={i + 1}
            reversed={i % 2 === 1}
          />
        ))}
      </div>
    </section>
  );
}

function ReadingProgramCard({
  program,
  number,
  reversed,
}: {
  program: ReadingProgram;
  number: number;
  reversed: boolean;
}) {
  return (
    <article
      className="
        group
        grid
        w-full
        grid-cols-1
        overflow-hidden
      
        transition-all
        duration-500
        hover:-translate-y-1
        hover:shadow-xl
        md:grid-cols-2
      "
    >
      {/* Image Side */}
      <div
        className={`
          relative
          aspect-[4/3]
          w-full
          overflow-hidden
          bg-neutral-200
          md:aspect-auto
          md:min-h-[440px]
          lg:min-h-[480px]
          ${reversed ? "md:order-2" : "md:order-1"}
        `}
      >
        {program.bgImage && (
          <Image
            src={program.bgImage}
            alt={program.title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        )}

        {/* Soft shade so the logo badge always reads clearly */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-transparent" />

        {/* Logo Badge - outer corner of the image */}
        <div
          className={`
            absolute
            top-4
            flex
            h-20
            w-32
            items-center
            justify-center
            p-2
            sm:top-5
            sm:h-24
            sm:w-36
            ${reversed ? "right-4 sm:right-5" : "left-4 sm:left-5"}
          `}
        >
          {program.logo && (
            <Image
              src={program.logo}
              alt={`${program.title} logo`}
              width={140}
              height={90}
              className="h-full w-full object-contain"
            />
          )}
        </div>
      </div>

      {/* Content Side */}
      <div
        className={`
          flex
          flex-col
          justify-center
          p-7
          sm:p-9
          lg:p-12
          ${reversed ? "md:order-1" : "md:order-2"}
        `}
      >
        {/* Title */}
        <h2
          className={`${spaceGrotesk.className} mt-5 break-words text-3xl font-semibold leading-tight tracking-[-1px] text-black sm:text-4xl lg:text-5xl`}
        >
          {program.title}
        </h2>

        {/* Class pill */}
        <p
          className={`${spaceGrotesk.className} mt-4 inline-flex w-fit rounded-full bg-black px-4 py-1.5 text-sm font-medium uppercase text-white`}
        >
          {program.className}
        </p>

        {/* Description */}
        <p
          className={`${comfortaa.className} mt-6 max-w-lg text-sm leading-7 text-neutral-600 sm:text-base sm:leading-8`}
        >
          {program.description}
        </p>
      </div>
    </article>
  );
}