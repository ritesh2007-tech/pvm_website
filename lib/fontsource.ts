type FontOptions = {
  display?: string;
  subsets?: string[];
  style?: string | string[];
  variable?: string;
  weight?: string | string[];
};

type FontConfig = {
  className: string;
  variable: string;
  style: {
    fontFamily: string;
  };
};

function createFont(
  className: string,
  family: string,
  fallback: string,
  defaultVariable: string,
) {
  return (options: FontOptions = {}): FontConfig => {
    const variable = options.variable ?? defaultVariable;

    return {
      className: `font-${className}`,
      variable: `font-variable-${variable.replace(/^--font-/, "")}`,
      style: {
        fontFamily: `"${family}", ${fallback}`,
      },
    };
  };
}

export const Anek_Tamil = createFont(
  "anek-tamil",
  "Anek Tamil Variable",
  "sans-serif",
  "--font-anek-tamil",
);
export const Comfortaa = createFont(
  "comfortaa",
  "Comfortaa Variable",
  "sans-serif",
  "--font-comfortaa",
);
export const Cormorant_Garamond = createFont(
  "cormorant-garamond",
  "Cormorant Garamond Variable",
  "serif",
  "--font-cormorant-garamond",
);
export const DM_Sans = createFont(
  "dm-sans",
  "DM Sans Variable",
  "sans-serif",
  "--font-dm-sans",
);
export const Figtree = createFont(
  "figtree",
  "Figtree Variable",
  "sans-serif",
  "--font-figtree",
);
export const Fraunces = createFont(
  "fraunces",
  "Fraunces Variable",
  "serif",
  "--font-fraunces",
);
export const Geist = createFont(
  "geist",
  "Geist Variable",
  "sans-serif",
  "--font-geist-sans",
);
export const Geist_Mono = createFont(
  "geist-mono",
  "Geist Mono Variable",
  "monospace",
  "--font-geist-mono",
);
export const Instrument_Sans = createFont(
  "instrument-sans",
  "Instrument Sans Variable",
  "sans-serif",
  "--font-instrument-sans",
);
export const Montserrat = createFont(
  "montserrat",
  "Montserrat",
  "sans-serif",
  "--font-montserrat",
);
export const Outfit = createFont(
  "outfit",
  "Outfit Variable",
  "sans-serif",
  "--font-outfit",
);
export const Poppins = createFont(
  "poppins",
  "Poppins",
  "sans-serif",
  "--font-poppins",
);
export const Sora = createFont(
  "sora",
  "Sora Variable",
  "sans-serif",
  "--font-sora",
);
export const Space_Grotesk = createFont(
  "space-grotesk",
  "Space Grotesk Variable",
  "sans-serif",
  "--font-space-grotesk",
);
export const Teachers = createFont(
  "teachers",
  "Teachers Variable",
  "sans-serif",
  "--font-teachers",
);
