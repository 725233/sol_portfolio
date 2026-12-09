/**
 * POSTERS on the Graphic Design page.
 *
 * Add a poster: put the image in /public/posters/ and set `src`,
 * e.g. src: "posters/summer-launch.jpg". Then change title, client, year and note.
 * Remove `sample: true` once it's real. Add or delete entries freely.
 */
export interface Poster {
  title: string;
  client: string;
  year: string;
  note: string;
  tools: string[];
  /** Image in /public, e.g. "posters/my-poster.jpg". Leave empty to show the sample artwork. */
  src?: string;
  /** Which sample artwork to draw while there's no image. */
  art: "lantern" | "gold" | "grid" | "sun" | "wave" | "type";
  /** Width : height. Most posters are 2:3 or A-size (1:1.414). */
  ratio?: number;
  /** For two-sided pieces (leaflets, flyers): every side in order. The first is shown on the wall. */
  sides?: string[];
  /** What to call each side in the viewer, e.g. "Side" or "Design". Default "Side". */
  sideLabel?: string;
  /** What it is, e.g. "Tri-fold leaflet". Shown in the viewer. */
  kind?: string;
  /** A video: plays in the viewer. `src` is its cover image. */
  video?: string;
  /** Opens the RC Corner room full screen instead of the viewer. */
  opensRoom?: boolean;
  /** Hang it at half width (two per row), for landscape screens. */
  half?: boolean;
  /** Hang it as a wide, featured frame on its own row. */
  wide?: boolean;
  sample?: boolean;
}

export const posters: Poster[] = [
  {
    title: "Raspberry Pi Ultimate Lab",
    client: "Besomi Group",
    year: "",
    kind: "Tri-fold leaflet, printed back to back",
    note: "A leaflet for an all-in-one Raspberry Pi lab bench: bold red and yellow, the product front and centre, with features, audiences and a closer look at the hardware.",
    tools: [],
    src: "posters/ultimate-lab-leaflet-1.webp",
    sides: ["posters/ultimate-lab-leaflet-1.webp", "posters/ultimate-lab-leaflet-2.webp"],
    art: "type",
    ratio: 2000 / 1414,
    wide: true,
  },
  {
    title: "Ultimate Lab, Red Wave",
    client: "Besomi Group",
    year: "",
    kind: "A4 poster",
    note: "Raspberry Pi Ultimate Lab poster: the bench anchors the bottom, close-up circles show the hardware, and the features run down the left in one clean column.",
    tools: [],
    src: "posters/ultimate-lab-poster-1.webp",
    art: "type",
    ratio: 1 / 1.414,
  },
  {
    title: "Ultimate Lab, Crimson",
    client: "Besomi Group",
    year: "",
    kind: "A4 poster",
    note: "A brighter, centred version: three detail shots under the title, features on one side and the benefits checklist on the other.",
    tools: [],
    src: "posters/ultimate-lab-poster-2.webp",
    art: "type",
    ratio: 1 / 1.414,
  },
  {
    title: "Ultimate Lab, Night Red",
    client: "Besomi Group",
    year: "",
    kind: "A4 poster",
    note: "Darker and moodier: deep red light, the detail circles stacked on the left and the copy on the right.",
    tools: [],
    src: "posters/ultimate-lab-poster-3.webp",
    art: "type",
    ratio: 1 / 1.414,
  },
  {
    title: "Ultimate Lab, Midnight",
    client: "Besomi Group",
    year: "",
    kind: "A4 poster",
    note: "The night edition: purple-black background, glowing red edges, and the bench shown from above so the controls lead the eye.",
    tools: [],
    src: "posters/ultimate-lab-poster-4.webp",
    art: "type",
    ratio: 1 / 1.414,
  },
  {
    title: "BD Ultrasonic Solid-State Battery",
    client: "BD Ultrasonic",
    year: "",
    kind: "Battery cover label, 4 designs",
    note: "Label for a 17,500 mAh solid-state battery pack. The capacity is the hero, cut by one green charge line, with the specs in a single row underneath. Four layouts, from centred to big and left-aligned.",
    tools: [],
    src: "posters/battery-cover-1.webp",
    sides: [
      "posters/battery-cover-1.webp",
      "posters/battery-cover-2.webp",
      "posters/battery-cover-3.webp",
      "posters/battery-cover-4.webp",
    ],
    sideLabel: "Design",
    art: "type",
    ratio: 2,
    wide: true,
  },
  {
    title: "Celestial Flight",
    client: "RC Corner",
    year: "",
    kind: "3D flight simulation, Chinese New Year project · 1:30",
    note: "A panoramic flight for the three-wall room: RC Corner drones lift off from a lantern-lit village, race along the Great Wall and through the mountains, then become a drone light show that draws the year's goat in the night sky.",
    tools: [],
    src: "work/celestial-flight.webp",
    video: "work/celestial-flight.mp4",
    art: "type",
    ratio: 4,
    wide: true,
  },
  {
    title: "RC Corner Immersive Room",
    client: "RC Corner",
    year: "",
    kind: "Three-wall LED experience",
    note: "The Chinese New Year room itself: lanterns, gold and red light wrapping around the visitor on three walls.",
    tools: ["Three.js", "LED walls"],
    src: "work/rc-corner-room.webp",
    opensRoom: true,
    art: "type",
    ratio: 16 / 9,
    wide: true,
  },
  {
    title: "JSS Media Intro",
    client: "JSS Media",
    year: "",
    kind: "Motion graphics · 0:20",
    note: "A short animated intro built around gold typography and light effects.",
    tools: ["Motion graphics", "3D animation"],
    src: "graphic-design/jss-media-intro-poster.jpg",
    video: "graphic-design/jss-media-intro.mp4",
    art: "type",
    ratio: 16 / 9,
    half: true,
  },
  {
    title: "JSS Sandy Logo",
    client: "JSS Media",
    year: "",
    kind: "Logo animation · 0:07",
    note: "The JSS mark forming out of swirling sand.",
    tools: [],
    src: "graphic-design/jss-sandy-logo.webp",
    video: "graphic-design/jss-sandy-logo.mp4",
    art: "type",
    ratio: 16 / 9,
    half: true,
  },
];

/** The id a piece gets on the Work wall, so other parts of the page can link to it. */
export const workId = (title: string) =>
  "work-" + title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
