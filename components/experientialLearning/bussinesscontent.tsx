import Image from "next/image";
import { Comfortaa, Space_Grotesk } from "next/font/google";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const comfortaa = Comfortaa({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

// Tall / short shapes in an order that staggers the three columns on desktop
// (column 1: tall + short, column 2: short + tall, column 3: tall + short).
const RATIOS = [
  "aspect-[3/4]", // tall
  "aspect-[4/3]", // short
  "aspect-[4/3]", // short
  "aspect-[3/4]", // tall
  "aspect-[3/4]", // tall
  "aspect-[4/3]", // short
];

const BusinessExploration = () => {
  const photos = [
    "/images/ExpLearning/el1.jpeg",
    "/images/ExpLearning/el2.jpeg",
    "/images/ExpLearning/el3.jpeg",
    "/images/ExpLearning/el4.jpeg",
    "/images/ExpLearning/el5.jpeg",
    "/images/ExpLearning/el6.jpeg",
  ];

  return (
    <section className="w-full bg-white px-6 py-20 md:px-10 lg:px-20">
      <div className="mx-auto max-w-7xl">
        {/* Content */}
        <div className="mx-auto mb-14 max-w-4xl text-center">
          <h2
            className={`${spaceGrotesk.className} mb-6 text-3xl font-semibold text-black md:text-4xl lg:text-5xl`}
          >
            Business Exploration
          </h2>

          <p
            className={`${comfortaa.className} text-base leading-8 text-gray-600 md:text-lg`}
          >
            An immersive business exploration! Our Class 11 & 12 students had
            an excellent experiential learning visit to leading local
            enterprises – Boutique Shop, Umamageshwari Agencies, Harish Music
            Academy & Vel Systems – understanding real-world business
            strategies used.
          </p>
        </div>

        {/* Masonry Photos */}
        <div className="columns-2 gap-4 lg:columns-3 lg:gap-6">
          {photos.map((photo, index) => (
            <div
              key={photo}
              className={`group relative mb-4 w-full break-inside-avoid overflow-hidden rounded-3xl bg-neutral-200 lg:mb-6 ${
                RATIOS[index % RATIOS.length]
              }`}
            >
              <Image
                src={photo}
                alt={`Business exploration visit ${index + 1}`}
                fill
                sizes="(max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BusinessExploration;