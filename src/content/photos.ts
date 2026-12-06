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
  "galouti-kebab": { src: null, alt: "Galouti Kebab", need: "Dish photo, 1200×1600 (portrait)" },
  "shahi-pani-puri": {
    src: "/images/shahi-pani-puri.jpg", w: 1170, h: 1463, position: "50% 65%",
    alt: "Shahi Pani Puri served over shot glasses of house-made waters", need: "",
  },
  "dal-bukhara": { src: null, alt: "Dal Bukhara", need: "Dish photo, 1200×1600" },
  "darbar-gosht-biryani": { src: null, alt: "Darbar Gosht Biryani in its sealed clay pot", need: "Dish photo, 1200×1600" },
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof PHOTOS;

const roseVideo: Photo = {
  src: "/images/rose-sparkler-poster.jpg", video: "/images/rose-sparkler.mp4", poster: "/images/rose-sparkler-poster.jpg",
  w: 720, h: 1280, alt: "A rose-petal sparkling drink at Qissa", need: "",
};
const drinkRose: Photo = { src: "/images/drink-rose.jpg", w: 1170, h: 1463, alt: "Rose-petal drink in the dining room at Qissa", need: "" };
const drinkPom: Photo = { src: "/images/drink-pomegranate.jpg", w: 1170, h: 1462, alt: "Pomegranate and mint cooler", need: "" };
const drinkMango: Photo = { src: "/images/drink-mango.jpg", w: 1170, h: 1170, alt: "A chilled mango drink by lamplight", need: "" };

/** Home page "From our Instagram" strip */
export const INSTAGRAM_STRIP: Photo[] = [roseVideo, PHOTOS["shahi-pani-puri"], drinkRose, PHOTOS.peacock, drinkPom, drinkMango];

/** Gallery page; empty slots are only shown in dev/preview as reminders */
export const GALLERY: Photo[] = [
  PHOTOS.peacock,
  PHOTOS["shahi-pani-puri"],
  roseVideo,
  PHOTOS.privateDining,
  drinkRose,
  drinkPom,
  PHOTOS.entrance,
  drinkMango,
  { src: null, alt: "Signature dishes", need: "More dish photos (kebabs, curries, biryani), 1600×1600" },
];
