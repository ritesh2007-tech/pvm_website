import React from "react";

export default function HeroVocational({
  heroImage = "/images/vocational.png",
}) {
  return (
    /* Outer section: white space on the left and right */
    <section className="w-full bg-white px-2 sm:px-6 md:px-8 lg:px-5">
      {/* Inner hero box with rounded bottom corners */}
      <div className="relative h-[75vh] min-h-[520px] w-full overflow-hidden rounded-b-3xl bg-[#241F1A] lg:rounded-b-[40px]">
        {/* Background photo */}
        <img
          src={heroImage}
          alt="Middle school students practicing a vocational skill"
          className="absolute inset-0 h-full w-full object-cover"
        />

        {/* Directional overlay — darker on the left where the text sits */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#241F1A] via-[#241F1A]/25 to-[#241F1A]/20" />

        {/* Content */}
        <div className="relative z-10 mx-auto flex h-full max-w-6xl flex-col justify-center px-6 md:px-12">
          <h1
            className="max-w-2xl text-[42px] leading-[1.08] text-[#F2EDE1] sm:text-[56px] md:text-[100px]"
            style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 800 }}
          >
            Vocational Education
          </h1>

          <p
            className="mt-6 max-w-md text-[16px] leading-relaxed text-[#F2EDE1]/85 sm:text-[17px]"
            style={{ fontFamily: "'Sora', sans-serif" }}
          >
            Hands-on skills, real trades, and the confidence that comes from
            making something with your own hands.
          </p>
        </div>
      </div>
    </section>
  );
}