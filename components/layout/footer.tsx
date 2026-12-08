"use client";

import { Space_Grotesk, Comfortaa } from "@/lib/fontsource";
import { MapPin, Phone, Mail } from "lucide-react";
import {FaInstagram,FaFacebook,FaLinkedin,FaYoutube,} 
from "react-icons/fa";
import MarquueeSchoolName from "../home/marqueeschoolname";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const comfortaa = Comfortaa({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About PVM", href: "/AboutPVM" },
  { label: "Admission", href: "https://app.schoolcanvas.com/AdmissionQE/registrationPVM&FormId=MTE3OQ==" },
  { label: "Curriculum", href: "/Curriculum" },
  { label: "Contact Us", href: "/Contact" },
];

const socialLinks = [
  {label: "Instagram",Icon: FaInstagram,href: "https://www.instagram.com/prasanvidyamandir?obrf=MTFwdzY0cjhyYzBhdg==",},
  {label: "Facebook",Icon: FaFacebook,href: "https://www.facebook.com/profile.php?id=100090942145355&rdid=BXpePUStlKDABgao&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1FTYv4ah1W%2F#",},
  {label: "LinkedIn",Icon: FaLinkedin,href: "https://www.linkedin.com/company/pvmandir/",},
  {label: "YouTube",Icon: FaYoutube,href: "https://youtube.com/@prasanvidyamandir?si=6zt6UwQxkvmh44kY",},
];

export default function Footer() {
  return (
    <footer className="relative w-full bg-white text-black pt-20 pb-4 md:pt-30">

      {/* School Name Marquee */}
      <MarquueeSchoolName />

      <div className="relative z-10 px-6 md:px-12 pt-10">

        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-12 items-start">

          {/* Brand */}
          <div className="flex flex-col gap-4">

            <p
              className={`${comfortaa.className} text-sm md:text-base text-black/60 leading-relaxed max-w-xs`}
            >
              Nurturing students for Global Readiness with Indian Roots.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-6">

            <h2
              className={`${spaceGrotesk.className} font-bold text-xl md:text-3xl`}
            >
              Quick Links
            </h2>

            <div
              className={`${comfortaa.className} flex flex-col gap-4 text-black text-sm md:text-base`}
            >
              {quickLinks.map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  className="underline underline-offset-4 hover:text-black/60 transition"
                >
                  <span className="text-base md:text-[20px]">⤷</span> {label}
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-6">

            <h2
              className={`${spaceGrotesk.className} font-bold text-xl md:text-3xl`}
            >
              Contact
            </h2>

            <div
              className={`${comfortaa.className} text-sm md:text-base space-y-5 text-black/70`}
            >

              <div className="flex items-start gap-3">
                <MapPin
                  size={20}
                  className="shrink-0 mt-1"
                />

                <span>
                  Vadapathy Mamandur Village, Mamandur, Tamil Nadu 603111
                </span>
              </div>

              <div className="flex items-center gap-3">
                <Phone
                  size={20}
                  className="shrink-0"
                />

                <span>
                  +91 9841097708
                </span>
              </div>

              <div className="flex items-start gap-3">
                <Mail
                  size={20}
                  className="shrink-0 mt-1"
                />

                <span className="break-all">
                  prasanvidyamandir@yahoo.com
                </span>
              </div>

            </div>
          </div>

          {/* Social */}
          <div className="flex flex-col gap-6">

            <h2
              className={`${spaceGrotesk.className} font-bold text-xl md:text-3xl`}
            >
              Follow Us
            </h2>

            <div className="flex items-center gap-3">
              {socialLinks.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="p-3 rounded-full hover:bg-black hover:text-white transition text-[20px] md:text-[25px]"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

        </div>

        {/* Bottom Copyright */}
        <div
          className={`${comfortaa.className} mt-16 w-full border-t border-black/10 pt-10 text-center text-xs md:text-sm text-black/50`}
        >
          © 2026 Prasan Vidya Mandir. All rights reserved.
        </div>
      </div>
    </footer>
  );
}