import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Besuki | CV Besuki Jaya Hanuris Sejahtera",
    short_name: "Besuki (BJHS)",
    description:
      "Produsen abon sapi, abon ayam, dan layanan maklon (OEM & White Label) berstandar CPPOB, BPOM RI MD, dan Halal BPJPH sejak 1984 dari Boyolali.",
    start_url: "/",
    display: "standalone",
    background_color: "#0b1c48",
    theme_color: "#0b1c48",
    lang: "id",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
