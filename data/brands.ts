export type BrandKey =
  | "jdot"
  | "khaadi"
  | "sapphire"
  | "gulAhmed"
  | "alkaram"
  | "limelight"
  | "bonanza"
  | "outfitters"
  | "ethnic"
  | "edenrobe";

export interface Brand {
  name: string;
  tagline: string;
  kiosk: string;
}

export const brands: Record<BrandKey, Brand> = {
  jdot: {
    name: "J.",
    tagline: "Tradition Meets Style",
    kiosk: "jdot-luckyone",
  },

  khaadi: {
    name: "Khaadi",
    tagline: "Express Your Style",
    kiosk: "khaadi-luckyone",
  },

  sapphire: {
    name: "Sapphire",
    tagline: "Style for Every Moment",
    kiosk: "sapphire-luckyone",
  },

  gulAhmed: {
    name: "Gul Ahmed",
    tagline: "Crafted for Every Season",
    kiosk: "gul-ahmed-luckyone",
  },

  alkaram: {
    name: "Alkaram Studio",
    tagline: "Wear Your Story",
    kiosk: "alkaram-luckyone",
  },

  limelight: {
    name: "Limelight",
    tagline: "Fashion Made Effortless",
    kiosk: "limelight-luckyone",
  },

  bonanza: {
    name: "Bonanza Satrangi",
    tagline: "Celebrate Your Style",
    kiosk: "bonanza-satrangi-luckyone",
  },

  outfitters: {
    name: "Outfitters",
    tagline: "Own Your Look",
    kiosk: "outfitters-luckyone",
  },

  ethnic: {
    name: "Ethnic",
    tagline: "Modern Roots",
    kiosk: "ethnic-luckyone",
  },

  edenrobe: {
    name: "Edenrobe",
    tagline: "Timeless Everyday Style",
    kiosk: "edenrobe-luckyone",
  },
};

export function getBrand(kiosk: string | null): Brand | null {
  if (!kiosk) return null;

  return (
    Object.values(brands).find((brand) => brand.kiosk === kiosk) ?? null
  );
}