/**
 * Photo manifest. Drop files into /public/images/ and set `src` (or `video` + `poster`).
 * Slots with `src: null` render an ornamental arch placeholder ("needed" tag in dev/preview).
 */
export type Photo = {
  src: string | null;
  alt: string;
  /** what we still need, shown in dev/preview while `src` is null */
  need: string;
  /** optional looping muted video; `src` (or `poster`) is used as its still */
  video?: string;
  poster?: string;
  /** CSS object-position for cropping */
  position?: string;
  w?: number;
  h?: number;
};

export const PHOTOS = {
  peacock: {
    src: "/images/qissa-peacock.jpg", w: 1440, h: 1920, position: "50% 40%",
    alt: "Qissa's illuminated crystal peacock sculpture", need: "",
  },
  storyChef: { src: null, alt: "The chef at Qissa", need: "Chef / kitchen portrait, 1600×2000" },
  privateDining: {
    src: "/images/dining-room.jpg", w: 1600, h: 1199, position: "60% 60%",
    alt: "The dining room at Qissa in the evening", need: "",
  },
  entrance: {
    src: "/images/entrance.jpg", w: 1547, h: 1279,
    alt: "The entrance to Qissa 藏梵軒 at Lisboeta Macau", need: "",
  },

  // signature dishes (keys = menu item ids)
  "galouti-kebab": {
    src: "/images/galouti-kebab.jpg", w: 1200, h: 1800, position: "50% 60%",
    alt: "Galouti Kebab: minced lamb patties on mini parathas with mint chutney", need: "",
  },
  "signature-murgh-malai-tikka": {
    src: "/images/murgh-malai-tikka.jpg", w: 1200, h: 1800, position: "45% 50%",
    alt: "Signature Murgh Malai Tikka, charred in the tandoor", need: "",
  },
  "paneer-kebab-sultani": {
    src: "/images/paneer-kebab-sultani.jpg", w: 1200, h: 1800, position: "55% 55%",
    alt: "Paneer Kebab Sultani with saffron marinade", need: "",
  },
  "shahi-pani-puri": {
    src: "/images/shahi-pani-puri.jpg", w: 1170, h: 1463, position: "50% 65%",
    alt: "Shahi Pani Puri served over shot glasses of house-made waters", need: "",
  },
  "dal-bukhara": { src: null, alt: "Dal Bukhara", need: "Dish photo, 1200×1600" },
  "darbar-gosht-biryani": {
    src: "/images/darbar-biryani.jpg", w: 1200, h: 1800, position: "50% 55%",
    alt: "Darbar biryani served in its clay pot", need: "",
  },
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof PHOTOS;

const roseVideo: Photo = {
  src: "/images/rose-sparkler-poster.jpg", video: "/images/rose-sparkler.mp4", poster: "/images/rose-sparkler-poster.jpg",
  w: 720, h: 1280, alt: "A rose-petal sparkling drink at Qissa", need: "",
};
const drinkRose: Photo = { src: "/images/drink-rose.jpg", w: 1170, h: 1463, alt: "Rose-petal drink in the dining room at Qissa", need: "" };
const drinkPom: Photo = { src: "/images/drink-pomegranate.jpg", w: 1170, h: 1462, alt: "Pomegranate and mint cooler", need: "" };
const chickenTikka: Photo = { src: "/images/chicken-tikka.jpg", w: 1200, h: 1800, position: "50% 50%", alt: "Tandoor-fired chicken tikka with mint chutney", need: "" };
const drinkSparkler: Photo = { src: "/images/drink-rose-sparkler.jpg", w: 1200, h: 1800, position: "50% 40%", alt: "A rose-petal sparkling drink by lamplight", need: "" };
const drinkAmber: Photo = { src: "/images/drink-amber.jpg", w: 1200, h: 1800, position: "50% 50%", alt: "An amber house drink with an orange twist", need: "" };
const drinkLassi: Photo = { src: "/images/drink-mango-lassi.jpg", w: 1200, h: 1800, position: "50% 50%", alt: "A tall mango drink at the table", need: "" };
const drinkMango: Photo = { src: "/images/drink-mango.jpg", w: 1170, h: 1170, alt: "A chilled mango drink by lamplight", need: "" };

/** Home page "From our Instagram" strip */
export const INSTAGRAM_STRIP: Photo[] = [roseVideo, PHOTOS["galouti-kebab"], PHOTOS["shahi-pani-puri"], PHOTOS.peacock, PHOTOS["darbar-gosht-biryani"], drinkSparkler];

/** Gallery page; empty slots are only shown in dev/preview as reminders */
export const GALLERY: Photo[] = [
  PHOTOS.peacock,
  PHOTOS["galouti-kebab"],
  roseVideo,
  PHOTOS["signature-murgh-malai-tikka"],
  PHOTOS.privateDining,
  PHOTOS["shahi-pani-puri"],
  drinkSparkler,
  PHOTOS["darbar-gosht-biryani"],
  PHOTOS["paneer-kebab-sultani"],
  drinkRose,
  chickenTikka,
  drinkAmber,
  PHOTOS.entrance,
  drinkPom,
  drinkLassi,
  drinkMango,
  { src: null, alt: "Curries", need: "Curry photos (Butter Chicken, Rogan Josh, Dal Bukhara), 1200×1600" },
];
