import Link from "next/link";
import { Anek_Tamil, Comfortaa, Figtree, Montserrat } from "next/font/google";

const figtree = Figtree({
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

const comfortaa = Comfortaa({
  subsets: ["latin"],
  weight: ["700"],
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["200", "700"],
  display: "swap",
});

const anekTamil = Anek_Tamil({
  subsets: ["tamil"],
  weight: ["200", "700"],
  display: "swap",
});

// Each name is visible for 2 seconds, so one full cycle is 4 seconds
const NAME_SWIPE = `
@keyframes name-swipe {
  0% { transform: translateY(100%); opacity: 0; }
  10%, 50% { transform: translateY(0); opacity: 1; }
  60%, 100% { transform: translateY(-100%); opacity: 0; }
}
`;

export default function HeroSection() {
  return (
    <section className={`${figtree.className} h-svh w-full bg-white`}>
      <div className="relative isolate h-full w-full overflow-hidden bg-neutral-900">
        {/* Background video */}
        <video
          className="absolute inset-0 -z-20 h-full w-full object-cover object-center portrait:object-[78%_center]"
          poster="/images/frame_025.jpg"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
        >
          <source src="/videos/pvm.mp4" type="video/mp4" />
        </video>

        {/* Shading to keep the white text readable */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/80 via-black/35 via-35% to-transparent to-65%" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-tr from-black/35 to-transparent to-50%" />

        {/* Soft shade behind the school name */}
        <div className="absolute inset-x-0 top-0 -z-10 h-2/5 bg-gradient-to-b from-black/65 to-transparent" />

        <div className="flex h-full flex-col justify-end gap-6 p-5 text-white sm:p-8 landscape:flex-row landscape:items-end landscape:justify-between landscape:p-[min(3.5vw,6svh)]">
          {/* Headline and buttons */}
          <div>
            {/* School name: swipes up between English and Tamil */}
            <style>{NAME_SWIPE}</style>
            <p className="mb-[1.5svh] grid overflow-hidden whitespace-nowrap text-[clamp(1.15rem,6vw,2rem)] leading-[1.7] landscape:text-[clamp(1.15rem,min(2.4vw,4.4svh),2.5rem)]">
              <span className={`${montserrat.className} col-start-1 row-start-1 uppercase tracking-[0.03rem] animate-[name-swipe_4s_ease-in-out_infinite] motion-reduce:animate-none`}>
                <span className="font-extralight">Prasan</span>{" "}
                <span className="font-black">Vidya Mandir</span>
              </span>
              <span lang="ta" className={`${anekTamil.className} col-start-1 row-start-1 animate-[name-swipe_4s_ease-in-out_-2s_infinite] motion-reduce:hidden`}>
                <span className="font-extralight">பிரசன்</span>{" "}
                <span className="font-bold">வித்யா மந்திர்</span>
              </span>
            </p>

            <h1 className="text-[clamp(2.1rem,10vw,4.5rem)] font-normal leading-[1.05] tracking-[-0.015em] landscape:text-[clamp(1.75rem,min(4.8vw,9svh),6rem)]">
              Nurturing students for{" "}
              <br className="hidden landscape:block" />
              Global Readiness with{" "}
              <br className="hidden landscape:block" />
              Indian Roots.
            </h1>

            <div className={`${comfortaa.className} mt-[3.5svh] flex flex-wrap items-center gap-3 text-[0.7rem] font-bold uppercase tracking-wide sm:text-[0.8rem] 2xl:text-sm`}>
              <Link   href="https://app.schoolcanvas.com/AdmissionQE/registrationPVM&FormId=MTE3OQ==" className="group flex items-center gap-1 rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
                <span className="flex h-12 items-center whitespace-nowrap rounded-full bg-white px-6 text-black transition-colors group-hover:bg-[#FF6200]">
                  Apply for Admission
                </span>
                <span className="grid size-12 place-items-center rounded-full bg-white text-black transition-colors group-hover:bg-[#FF6200]">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-5 transition-transform group-hover:translate-x-0.5" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </span>
              </Link>
              <Link href="/mandatory-public-disclosure" className="flex h-12 items-center whitespace-nowrap rounded-full border border-white/50 bg-white/10 px-6 backdrop-blur-sm transition-colors hover:bg-white hover:text-black focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
                Mandatory Disclosure
              </Link>
            </div>
          </div>

          {/* Supporting line */}
          <p className="max-w-sm text-sm leading-relaxed text-white/90 landscape:max-w-[min(24vw,24rem)] landscape:shrink-0 landscape:text-[clamp(0.7rem,1.1vw,1.1rem)]">
            Recognized among the best, our strength lies in purposeful nurturing
            that shapes capable, compassionate and confident learners.
          </p>
        </div>
      </div>
    </section>
  );
}