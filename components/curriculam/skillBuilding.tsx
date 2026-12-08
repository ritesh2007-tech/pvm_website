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

const LAST_WORDS = ["PROGRAMMES", "OPPORTUNITIES", "EXPERIENCES"];

const WORD_COLORS = ["text-orange-700", "text-[#8B5CF6]", "text-[#0F766E]"];

interface SkillProgramme {
  logo: string;
  title: string;
  className: string;
  description: string;
  bgImage?: string;
  secondImage?: string;
  fullWidth?: boolean;
}


const SKILL_PROGRAMMES: SkillProgramme[] = [
  {
    logo: "/images/logos/moneysmart.png",
    title: "MONEY SMART PROGRAMME",
    className: "CLASSES VI TO X",
    description:
      "NCFE Financial Literacy Programme that develops financial awareness and practical money-management skills. Students learn about savings and investments, along with the importance of making informed financial decisions.",
    bgImage: "/images/ca.png",
  },
  {
    logo: "/images/logos/schoolcinema.png",
    title: "SCHOOL CINEMAS",
    className: "CLASSES VI TO X",
    description:
      "An innovative film-based learning module by LXL, featuring specially curated and meaningful movies followed by discussions. These sessions help students develop essential life skills, values, empathy and a better understanding of the world around them.",
    bgImage: "/images/sr.png",
  },
  {
    logo: "/images/logos/caca.png",
    title: "CHILDREN AGAINST CHILD ABUSE (CACA)",
    className: "CLASSES I TO X",
    description:
      "A dedicated weekly programme that builds essential life skills and creates a safety net for children. Students learn about their special rights, personal safety and breaking gender stereotypes. The programme also introduces POCSO (Protection of Children from Sexual Offences) Act, helping children understand child protection and express concerns confidently.",
    bgImage: "/images/sr.png",
    fullWidth: true,
  },
  {
    logo: "/images/logos/bsg.png",
    title: "SCOUTS AND GUIDES / CUBS AND BULBULS",
    className: "CLASSES III AND V",
    description: "Be prepared. Do your best and aim to attain the best.",
    bgImage: "/images/ca.png",
    secondImage: "/images/sr.png",
  },
  {
    logo: "/images/logos/ncc.png",
    title: "NATIONAL CADET CORPS",
    className: "NCC",
    description:
      "Guided by the 3 (TN) Battalion Army Wing, the programme shapes the students through unity and discipline.",
    bgImage: "/images/ncc.jpeg",
  },
];

export default function SkillBuildingProgrammes() {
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
      <div className="mb-12 text-center">
        <h1
          className={`${spaceGrotesk.className} text-4xl font-light tracking-[-3px] text-black sm:text-5xl md:text-6xl lg:text-5xl`}
        >
          SKILL BUILDING{" "}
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

      {/* Cards */}
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-7 md:grid-cols-2">
        {SKILL_PROGRAMMES.map((program, i) => (
          <SkillProgrammeCard key={`${program.title}-${i}`} program={program} />
        ))}
      </div>
    </section>
  );
}

function SkillProgrammeCard({ program }: { program: SkillProgramme }) {
  const imageSizes = program.fullWidth
    ? "100vw"
    : "(max-width: 768px) 100vw, 50vw";

  return (
    <article
      className={`
        group
        flex
        w-full
        flex-col
        overflow-hidden
        rounded-[30px]
        border
        border-neutral-200
        bg-white
        shadow-sm
        transition-all
        duration-500
        hover:-translate-y-2
        hover:shadow-xl
        ${program.fullWidth ? "md:col-span-2" : ""}
      `}
    >
      {/* Text Content - Top */}
      <div className="p-6 sm:p-7 md:p-8 lg:p-9">
        <div className="flex items-start justify-between gap-4">
          <div>
            {/* Class pill */}
            <p
              className={`${spaceGrotesk.className} inline-flex rounded-full bg-orange-900 px-4 py-1.5 text-xs font-medium uppercase tracking-wider text-white sm:text-sm`}
            >
              {program.className}
            </p>

            {/* Title */}
            <h2
              className={`${spaceGrotesk.className} mt-4 break-words text-2xl font-semibold leading-tight tracking-[-0.5px] text-black sm:text-3xl lg:text-4xl`}
            >
              {program.title}
            </h2>
          </div>

          {/* Logo */}
          {program.logo && (
            <div className="flex h-16 w-24 shrink-0 items-center justify-center sm:h-20 sm:w-28">
              <Image
                src={program.logo}
                alt={`${program.title} logo`}
                width={112}
                height={80}
                className="h-full w-full object-contain"
              />
            </div>
          )}
        </div>

        {/* Description */}
        <p
          className={`${comfortaa.className} mt-4 max-w-3xl text-sm leading-7 text-neutral-600 sm:text-base`}
        >
          {program.description}
        </p>
      </div>

      {/* Image - Bottom, fills the rest of the card */}
      <div
        className={`
          relative
          flex
          min-h-[260px]
          flex-1
          gap-1
          overflow-hidden
          bg-neutral-200
          sm:min-h-[320px]
          ${program.fullWidth ? "lg:min-h-[420px]" : "lg:min-h-[360px]"}
        `}
      >
        {program.bgImage && (
          <div className="relative flex-1 overflow-hidden">
            <Image
              src={program.bgImage}
              alt={program.title}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes={program.secondImage ? "(max-width: 768px) 50vw, 25vw" : imageSizes}
            />
          </div>
        )}

        {/* Second photo sits beside the first (Scouts) */}
        {program.secondImage && (
          <div className="relative flex-1 overflow-hidden">
            <Image
              src={program.secondImage}
              alt={`${program.title} activity`}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 50vw, 25vw"
            />
          </div>
        )}
      </div>
    </article>
  );
}