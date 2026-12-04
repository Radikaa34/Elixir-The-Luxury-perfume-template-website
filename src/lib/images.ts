/**
 * Central image registry. Every picture on the site is an original 3D render
 * stored locally (see /render). Swap a file here to replace it everywhere.
 */
import bottleSignature from "@/assets/images/bottle-signature.webp";
import bottleNoir from "@/assets/images/bottle-noir.webp";
import bottleRouge from "@/assets/images/bottle-rouge.webp";
import bottleAmber from "@/assets/images/bottle-amber.webp";
import noir from "@/assets/images/noir.jpg";
import rouge from "@/assets/images/rouge.jpg";
import amber from "@/assets/images/amber.jpg";
import liquid from "@/assets/images/liquid.jpg";
import petals from "@/assets/images/petals.jpg";
import ingredients from "@/assets/images/ingredients.jpg";
import botanical from "@/assets/images/botanical.jpg";
import glass from "@/assets/images/glass.jpg";
import top from "@/assets/images/top.jpg";
import heart from "@/assets/images/heart.jpg";
import base from "@/assets/images/base.jpg";
import inspiration from "@/assets/images/inspiration.jpg";
import composition from "@/assets/images/composition.jpg";
import creation from "@/assets/images/creation.jpg";
import sunset from "@/assets/images/sunset.jpg";
import rain from "@/assets/images/rain.jpg";
import midnight from "@/assets/images/midnight.jpg";
import bottleOud from "@/assets/images/bottle-oud.webp";
import bottleIris from "@/assets/images/bottle-iris.webp";
import bottlePluie from "@/assets/images/bottle-pluie.webp";
import oud from "@/assets/images/oud.jpg";
import iris from "@/assets/images/iris.jpg";
import pluie from "@/assets/images/pluie.jpg";

export const images = {
  bottleSignature: { src: bottleSignature, alt: "ÉLIXIR extrait de parfum in a clear glass bottle with a square gold cap" },
  bottleNoir: { src: bottleNoir, alt: "ÉLIXIR Noir, a smoked black glass bottle with gold lettering" },
  bottleRouge: { src: bottleRouge, alt: "ÉLIXIR Rouge, a rounded red glass bottle with a gold sphere cap" },
  bottleAmber: { src: bottleAmber, alt: "ÉLIXIR Amber, a golden amber bottle with a fluted gold cap" },
  noir: { src: noir, alt: "Noir bottle among black peppercorns and dark cedar" },
  rouge: { src: rouge, alt: "Rouge bottle surrounded by deep red roses and petals" },
  amber: { src: amber, alt: "Amber bottle with vanilla pods, sandalwood, bergamot and resin" },
  liquid: { src: liquid, alt: "Drops falling into rippling amber perfume" },
  petals: { src: petals, alt: "A crimson rose and scattered petals beaded with water" },
  ingredients: { src: ingredients, alt: "Fragrance ingredients on dark stone: woods, vanilla, citrus, pepper, resin and rose" },
  botanical: { src: botanical, alt: "Jasmine blossoms, green leaves and bergamot against deep olive shadow" },
  glass: { src: glass, alt: "Close-up of a perfume bottle's gold cap and glass shoulder with droplets" },
  top: { src: top, alt: "Bergamot and cut citrus with fresh leaves and falling droplets" },
  heart: { src: heart, alt: "Red and blush roses with white jasmine flowers" },
  base: { src: base, alt: "Amber resin, vanilla pods, dark woods and a flask of golden oil" },
  inspiration: { src: inspiration, alt: "A rose, botanicals and citrus gathered for a new composition" },
  composition: { src: composition, alt: "Glass flasks and a pipette blending perfume oils" },
  creation: { src: creation, alt: "The finished ÉLIXIR bottle on a stone plinth under a warm spotlight" },
  sunset: { src: sunset, alt: "ÉLIXIR bottle glowing before a low golden sun, with dried grasses and an apricot rose" },
  rain: { src: rain, alt: "ÉLIXIR bottle seen through rain-beaded glass, among wet flowers in cool blue light" },
  midnight: { src: midnight, alt: "ÉLIXIR Noir in deep midnight shadow beside a crimson rose, edged in violet and red light" },
  bottleOud: { src: bottleOud, alt: "ÉLIXIR Oud, a deep mahogany bottle with a fluted gold cap" },
  bottleIris: { src: bottleIris, alt: "ÉLIXIR Iris, a violet cylindrical bottle with a gold sphere cap" },
  bottlePluie: { src: bottlePluie, alt: "ÉLIXIR Pluie, an aqua glass bottle with a square gold cap" },
  oud: { src: oud, alt: "Oud bottle among dark woods, saffron threads and resin" },
  iris: { src: iris, alt: "Iris bottle surrounded by violet blooms and petals" },
  pluie: { src: pluie, alt: "Pluie bottle with lime, jasmine, green leaves and water droplets" },
} as const;

export type ImageKey = keyof typeof images;
