// Placeholder until the studio shares its WhatsApp number (digits only, with country code).
export const WHATSAPP_NUMBER = "2340000000000";
export const EMAIL = "belacphotography@gmail.com";
export const INSTAGRAM = "https://instagram.com/belacstudios";

export const VAT_RATE = 0.075;

// Assumed studio hours, confirm with the studio.
export const OPEN_HOUR = 9;
export const LAST_START_HOUR = 17;
export const CLOSED_DAY = 0; // Sunday

export const naira = (n) => "₦" + n.toLocaleString("en-US");

const express = { id: "express", label: "Express shoot and edit", price: 30000, max: 1 };

export const services = [
  {
    id: "portrait",
    name: "Portrait sessions",
    note: "Each session covers one person.",
    packages: [
      { id: "30m", label: "30 minutes", detail: "3 edited high resolution images", price: 65000 },
      { id: "1h", label: "1 hour", detail: "6 edited high resolution images", price: 120000 },
      { id: "2h", label: "2 hours", detail: "9 edited high resolution images", price: 230000 },
    ],
    addons: [{ id: "edit", label: "Extra edited image", price: 10000, max: 20 }, express],
  },
  {
    id: "family",
    name: "Family sessions",
    note: "Each session covers a family of 2 to 5 people.",
    people: true,
    packages: [
      { id: "1h", label: "1 hour", detail: "5 edited high resolution images", price: 150000 },
      { id: "2h", label: "2 hours", detail: "10 edited high resolution images", price: 250000 },
    ],
    addons: [{ id: "edit", label: "Extra edited image", price: 15000, max: 20 }, express],
  },
  {
    id: "kids",
    name: "Kids sessions",
    note: "Each session covers one child.",
    packages: [
      { id: "1h", label: "1 hour", detail: "4 edited high resolution images", price: 85000 },
      { id: "2h", label: "2 hours", detail: "10 edited high resolution images", price: 170000 },
    ],
    addons: [{ id: "edit", label: "Extra edited image", price: 10000, max: 20 }, express],
  },
  {
    id: "rental",
    name: "Studio rental",
    note: "Camera rental is available in the studio only.",
    packages: [
      { id: "1h-1", label: "1 hour", detail: "1 backdrop choice, 2 light setups, props", price: 30000 },
      { id: "1h-2", label: "1 hour", detail: "2 backdrop choices, 4 light setups, props", price: 60000 },
      { id: "day", label: "Full day, 6 hours", detail: "", price: 200000 },
    ],
    addons: [
      { id: "r6", label: "Canon R6 with RF 50mm f1.8", price: 20000, max: 1 },
      { id: "fx3", label: "Sony FX3 with 24-70mm f2.8", price: 50000, max: 1 },
      { id: "lens", label: "Extra lens", price: 15000, max: 4 },
    ],
  },
  {
    id: "podcast",
    name: "Podcast hosting",
    note: "Cameras on hand: Sony FX3, Canon R6 Mark II and Canon R6. Video editing is priced after a conversation.",
    packages: [
      { id: "1h-1", label: "1 hour", detail: "1 camera and lens, 2 light setups, props", price: 60000 },
      { id: "1h-2", label: "1 hour", detail: "2 cameras and lenses, 2 light setups, props", price: 100000 },
      { id: "month", label: "Monthly subscription", detail: "One day a week", price: 200000 },
    ],
    addons: [],
  },
];

export const photos = [
  { src: "silhouette-profile", w: 1200, h: 1439, alt: "Profile silhouette of a man with his eyes closed against a white background" },
  { src: "silhouette-phone", w: 1200, h: 1440, alt: "Silhouette of a man in a suit walking past a studio wall, looking at his phone" },
  { src: "amber-chair-red", w: 1200, h: 1536, alt: "Woman in a red patterned dress reclining in a cane chair under amber light" },
  { src: "gele-standing", w: 1200, h: 1536, alt: "Woman in a green gele and pink beaded lace outfit holding a green sash" },
  { src: "suit-chair", w: 1200, h: 1440, alt: "Man in a grey double breasted suit and red tie seated in a cane chair" },
  { src: "blue-beam", w: 1200, h: 1536, alt: "Woman in a pale blue peplum set standing in a diagonal beam of light" },
  { src: "white-set-stool", w: 1200, h: 1440, alt: "Woman in a white shirt and trousers seated on a wooden stool" },
  { src: "cane-lamp", w: 1200, h: 1440, alt: "Man in a flowing robe and cap standing with a cane beneath a single lamp" },
  { src: "red-dress-back", w: 1200, h: 1536, alt: "Woman in a red and navy ruched dress looking back over her shoulder and smiling" },
  { src: "white-lying", w: 1200, h: 1440, alt: "Woman in a white off shoulder dress lying in a pool of amber light" },
  { src: "black-dress-chair", w: 1200, h: 1536, alt: "Woman in a black one shoulder gown seated sideways on a cane chair" },
  { src: "gele-sunglasses", w: 1200, h: 1536, alt: "Woman in a green gele lowering her sunglasses against a golden background" },
  { src: "suit-walk", w: 1200, h: 1440, alt: "Man in a grey suit and red tie striding across a grey backdrop" },
  { src: "white-chair-dark", w: 1200, h: 1440, alt: "Woman in a white off shoulder dress seated in a cane chair in low light" },
  { src: "red-dress-dark", w: 1200, h: 2048, alt: "Woman in a red beaded gown reclining on a chair in a pool of warm light" },
  { src: "blue-dress", w: 1200, h: 1536, alt: "Woman in a fitted blue dress and gold heels turning to look at the camera" },
  { src: "silhouette-dress", w: 1200, h: 1440, alt: "Silhouette of a woman in a long dress with her hands in her hair" },
  { src: "white-dress-standing", w: 1200, h: 1440, alt: "Smiling woman in a draped white dress against a beige backdrop" },
  { src: "gele-profile", w: 1200, h: 1536, alt: "Woman in a green gele looking over her shoulder against a dark green backdrop" },
];
