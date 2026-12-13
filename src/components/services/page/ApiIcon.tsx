import type { SVGProps } from "react";

// The Exprovia API names its icons after lucide ("LuUsers"). This site does
// not ship an icon library, so each name maps to a hand-drawn path in the same
// style (24px grid, 2px rounded stroke). Several names share one drawing;
// unknown names fall back to "sparkles".
const P: Record<string, string> = {
  users:
    "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75",
  cart: "M2 3h2l2.2 11h11.5l2-8H5M9 20h.01M17 20h.01",
  bag: "M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4ZM3 6h18M16 10a4 4 0 0 1-8 0",
  store: "M3 10h18l-2-7H5l-2 7Zm1 0v11h16V10M9 21v-7h6v7",
  truck:
    "M1 4h14v12H1ZM15 9h4l3 3v4h-7M5.5 21a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5M18.5 21a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5",
  receipt:
    "M4 2v20l3-2 3 2 2-2 2 2 3-2 3 2V2l-3 2-3-2-2 2-2-2-3 2ZM8 9h8M8 13h8",
  tags: "M3 3h8l10 10-8 8L3 11ZM7.5 7.5h.01",
  card: "M2 5h20v14H2ZM2 10h20M6 15h4",
  lock: "M5 11h14v10H5ZM8 11V7a4 4 0 0 1 8 0v4",
  key: "M2.5 15.5a4.5 4.5 0 1 0 9 0 4.5 4.5 0 1 0-9 0M10.2 12.3 21 2M16 7l3 3M19 4l2 2",
  shield: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z",
  shieldCheck: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10ZM9 12l2 2 4-4",
  search: "M21 21l-4.3-4.3M19 11a8 8 0 1 1-16 0 8 8 0 0 1 16 0",
  eye: "M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0",
  target:
    "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M18 12a6 6 0 1 1-12 0 6 6 0 0 1 12 0M14 12a2 2 0 1 1-4 0 2 2 0 0 1 4 0",
  chartLine: "M3 3v18h18M7 15l4-4 4 4 5-6",
  chartColumn: "M3 3v18h18M8 17v-4M13 17V9M18 17V5",
  chartPie: "M21.2 15.9A10 10 0 1 1 8 2.8M22 12A10 10 0 0 0 12 2v10Z",
  trending: "M22 7l-8.5 8.5-5-5L2 17M16 7h6v6",
  activity: "M22 12h-4l-3 9L9 3l-3 9H2",
  gauge: "M12 14l4-4M3.34 19a10 10 0 1 1 17.32 0",
  globe:
    "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M3 12h18M12 3c5 5 5 13 0 18-5-5-5-13 0-18",
  mapPin:
    "M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0ZM12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6",
  plug: "M12 22v-5M9 8V2M15 8V2M18 8v5a6 6 0 0 1-12 0V8Z",
  message: "M7.9 20A9 9 0 1 0 4 16.1L2 22Z",
  mail: "M3 5h18v14H3ZM3 5l9 8 9-8",
  phone:
    "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z",
  mic: "M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3ZM19 10v2a7 7 0 0 1-14 0v-2M12 19v3",
  volume: "M11 5 6 9H2v6h4l5 4ZM15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14",
  megaphone: "M3 11v3l15 5V6ZM11.6 16.8a3 3 0 1 1-5.8-1.6",
  contact:
    "M4 3h16v18H4ZM9 10a3 3 0 1 0 6 0 3 3 0 0 0-6 0M7.5 17a4.5 4.5 0 0 1 9 0",
  headset:
    "M3 14v-2a9 9 0 0 1 18 0v2M3 14h3v6H4a1 1 0 0 1-1-1ZM21 14h-3v6h2a1 1 0 0 0 1-1Z",
  layout: "M3 3h18v7H3ZM3 14h9v7H3ZM16 14h5v7h-5Z",
  dashboard: "M3 3h7v9H3ZM14 3h7v5h-7ZM14 12h7v9h-7ZM3 16h7v5H3Z",
  window: "M2 4h20v16H2ZM2 9h20M6 6.5h.01M9.5 6.5h.01",
  monitor: "M2 3h20v14H2ZM8 21h8M12 17v4",
  table: "M3 3h18v18H3ZM3 9h18M3 15h18M9 3v18",
  calendar: "M4 5h16v16H4ZM8 3v4M16 3v4M4 10h16",
  book: "M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2ZM22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7Z",
  file: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8ZM14 2v6h6M8 13h8M8 17h6",
  scan: "M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2M7 8h8M7 12h10M7 16h6",
  clipboard:
    "M9 2h6v4H9ZM16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2M9 14l2 2 4-4",
  list: "M3 17l2 2 4-4M3 7l2 2 4-4M13 6h8M13 12h8M13 18h8",
  database:
    "M12 8c5 0 9-1.3 9-3s-4-3-9-3-9 1.3-9 3 4 3 9 3M3 5v14c0 1.7 4 3 9 3s9-1.3 9-3V5M3 12c0 1.7 4 3 9 3s9-1.3 9-3",
  server: "M2 3h20v7H2ZM2 14h20v7H2ZM6 6.5h.01M6 17.5h.01",
  cloud: "M17.5 19H9a7 7 0 1 1 6.7-9h1.8a4.5 4.5 0 1 1 0 9Z",
  blocks: "M3 3h8v8H3ZM13 3h8v8h-8ZM3 13h8v8H3ZM13 13h8v8h-8Z",
  boxes: "M12 2 3 7v10l9 5 9-5V7ZM3 7l9 5 9-5M12 12v10",
  code: "m8 7-5 5 5 5M16 7l5 5-5 5M14 3l-4 18",
  braces:
    "M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5a2 2 0 0 0 2 2h1M16 21h1a2 2 0 0 0 2-2v-5a2 2 0 0 1 2-2 2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1",
  terminal: "m4 17 6-6-6-6M12 19h8",
  cpu: "M5 5h14v14H5ZM9 9h6v6H9ZM9 2v3M15 2v3M9 19v3M15 19v3M19 9h3M19 15h3M2 9h3M2 15h3",
  bot: "M12 8V4H8M4 8h16v12H4ZM2 14h2M20 14h2M15 13v2M9 13v2",
  brain:
    "M12 5a3 3 0 0 0-6 .5 3 3 0 0 0-2 5.5 3 3 0 0 0 2 5 3 3 0 0 0 6 1ZM12 5a3 3 0 0 1 6 .5 3 3 0 0 1 2 5.5 3 3 0 0 1-2 5 3 3 0 0 1-6 1ZM12 5v16",
  sparkles:
    "M12 3l1.9 5.8 5.8 1.9-5.8 1.9L12 18.4l-1.9-5.8-5.8-1.9 5.8-1.9ZM5 3v4M3 5h4M19 17v4M17 19h4",
  zap: "M13 2 4 14h7l-1 8 10-12h-7Z",
  workflow: "M3 3h7v7H3ZM14 14h7v7h-7ZM6.5 10v4a3 3 0 0 0 3 3H14",
  webhook:
    "M18 16.98h-5.99c-1.1 0-1.95.94-2.48 1.9A4 4 0 0 1 2 17c.01-.7.2-1.4.57-2M6 17l3.13-5.78c.53-.97.1-2.18-.5-3.1a4 4 0 1 1 6.89-4.06M12 6l3.13 5.73C15.66 12.7 16.9 13 18 13a4 4 0 0 1 0 8",
  refresh:
    "M3 12a9 9 0 0 1 15-6.7L21 8M21 3v5h-5M21 12a9 9 0 0 1-15 6.7L3 16M3 21v-5h5",
  repeat:
    "m17 2 4 4-4 4M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4M21 13v2a3 3 0 0 1-3 3H3",
  rocket:
    "M4.5 16.5c-1.5 1.3-2 5-2 5s3.7-.5 5-2c.7-.8.7-2.1-.1-2.9a2.2 2.2 0 0 0-2.9-.1ZM12 15l-3-3a22 22 0 0 1 2-4A12.9 12.9 0 0 1 22 2c0 2.7-.8 7.5-6 11a22.4 22.4 0 0 1-4 2ZM9 12H4s.6-3 2-4c1.6-1.1 5 0 5 0M12 15v5s3-.6 4-2c1.1-1.6 0-5 0-5",
  lightbulb: "M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2Z",
  pen: "M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z",
  palette:
    "M12 22a10 10 0 1 1 10-10c0 3-2 4-4 4h-2a2 2 0 0 0-1 3.7c.6.4 1 1 1 1.6 0 .4-.4.7-1 .7ZM7.5 10.5h.01M12 7.5h.01M16.5 10.5h.01",
  pointer: "M3 3l7 17 2.5-7.4L20 10ZM13 13l6 6",
  handshake:
    "M11 17l2 2a1 1 0 1 0 3-3M14 14l2.5 2.5a1 1 0 1 0 3-3l-3.9-3.9a3 3 0 0 0-4.2 0l-.9.9a1 1 0 1 1-3-3l2.8-2.8a5.8 5.8 0 0 1 7-.9l.5.3a2 2 0 0 0 1.4.3L21 4M21 3l1 11h-2M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3M3 4h8",
  briefcase: "M3 7h18v14H3ZM8 7V3h8v4M3 12l9 3 9-3",
  building:
    "M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18ZM6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2M10 6h4M10 10h4M10 14h4M10 18h4",
  flask:
    "M9 3h6M10 3v7l-5.5 8.2A2 2 0 0 0 6.2 21h11.6a2 2 0 0 0 1.7-2.8L14 10V3M7 15h10",
  languages: "m5 8 6 6M4 14l6-6 2-3M2 5h12M7 2h1M22 22l-5-10-5 10M14 18h6",
  star: "m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3l-5.6 2.9 1.1-6.2L3 9.6l6.2-.9Z",
  instagram:
    "M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5ZM16 11.4A4 4 0 1 1 12.6 8 4 4 0 0 1 16 11.4ZM17.5 6.5h.01",
  play: "M2.5 7.1a24 24 0 0 0 0 9.8 2 2 0 0 0 1.4 1.4 49.6 49.6 0 0 0 16.2 0 2 2 0 0 0 1.4-1.4 24 24 0 0 0 0-9.8 2 2 0 0 0-1.4-1.4 49.6 49.6 0 0 0-16.2 0 2 2 0 0 0-1.4 1.4ZM10 15l5-3-5-3Z",
  hash: "M4 9h16M4 15h16M10 3 8 21M16 3l-2 18",
  basket:
    "M15 11l-1 9M19 11l-4-7M2 11h20M3.5 11l1.6 7.4a2 2 0 0 0 2 1.6h9.8a2 2 0 0 0 2-1.6l1.7-7.4M4.5 15.5h15M5 11l4-7M9 11l1 9",
  ruler:
    "M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.4 2.4 0 0 1 0-3.4l2.6-2.6a2.4 2.4 0 0 1 3.4 0ZM14.5 12.5l2-2M11.5 9.5l2-2M8.5 6.5l2-2M17.5 15.5l2-2",
  columns: "M3 3h18v18H3ZM12 3v18",
  userCheck:
    "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M16 11l2 2 4-4",
  slidersH:
    "M21 4h-7M10 4H3M21 12h-9M8 12H3M21 20h-5M12 20H3M14 2v4M8 10v4M16 18v4",
  slidersV:
    "M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M2 14h4M10 8h4M18 16h4",
  filter: "M22 3H2l8 9.5V19l4 2v-8.5Z",
  heart:
    "M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7ZM12 5 9 8a2.1 2.1 0 0 0 3 3l2-2 4 4",
  tag: "M12.6 2.6A2 2 0 0 0 11.2 2H4a2 2 0 0 0-2 2v7.2a2 2 0 0 0 .6 1.4l8.7 8.7a2.4 2.4 0 0 0 3.4 0l6.6-6.6a2.4 2.4 0 0 0 0-3.4ZM7.5 7.5h.01",
  bell: "M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.9 1.9 0 0 0 3.4 0",
  wrench:
    "M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9Z",
  cap: "M22 10 12 5 2 10l10 5ZM6 12v5c3 3 9 3 12 0v-5M22 10v6",
  compass:
    "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M16.2 7.8l-2.1 6.3-6.3 2.1 2.1-6.3Z",
  help: "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01",
  clock: "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M12 6v6l4 2",
  calculator:
    "M4 2h16v20H4ZM8 6h8M16 14v4M16 10h.01M12 10h.01M8 10h.01M12 14h.01M8 14h.01M12 18h.01M8 18h.01",
  siren:
    "M7 18v-6a5 5 0 1 1 10 0v6M5 21a1 1 0 0 1-1-1v-1a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1ZM21 12h1M18.5 4.5 18 5M2 12h1M12 2v1M4.9 4.9l.7.7M12 12v6",
  camera:
    "M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3ZM15 13a3 3 0 1 1-6 0 3 3 0 0 1 6 0",
  landmark: "M3 22h18M6 18v-7M10 18v-7M14 18v-7M18 18v-7M12 2l8 5H4Z",
  route:
    "M3 19a3 3 0 1 0 6 0 3 3 0 1 0-6 0M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15M15 5a3 3 0 1 0 6 0 3 3 0 1 0-6 0",
  fileUp:
    "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8ZM14 2v6h6M12 18v-6M9 15l3-3 3 3",
  inbox:
    "M22 12h-6l-2 3h-4l-2-3H2M5.5 5.1 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.5-6.9A2 2 0 0 0 16.8 4H7.2a2 2 0 0 0-1.7 1.1Z",
  panels: "M3 3h18v18H3ZM3 9h18M9 21V9",
  settings:
    "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z",
  circleCheck: "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M9 12l2 2 4-4",
  playTri: "M6 3l14 9-14 9Z",
  map: "M9 3 3 6v15l6-3 6 3 6-3V3l-6 3ZM9 3v15M15 6v15",
  alert:
    "M21.7 18 13.7 4a2 2 0 0 0-3.5 0l-8 14a2 2 0 0 0 1.8 3h16a2 2 0 0 0 1.7-3ZM12 9v4M12 17h.01",
  link: "M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7",
  fingerprint:
    "M12 10a2 2 0 0 0-2 2c0 1 0 3-1 5M14 13.1c0 2.5 0 5-1 6.9M17.3 21c.3-1.5.7-3 .7-5M2 12a10 10 0 0 1 18-6M2 16h.01M21.8 16c.2-2 .1-5.4 0-6M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .3-2M8.6 22c.4-1 .8-2 .9-3M9 6.8a6 6 0 0 1 9 5.2v2",
  radar:
    "M19.1 4.9A10 10 0 0 0 7 3.3M4 6h.01M2.3 9.6A10 10 0 1 0 21.3 8.4M16.2 7.8A6 6 0 1 0 8.2 16.7M12 18h.01M18 11.7a6 6 0 0 1-2.2 5M14 12a2 2 0 1 1-4 0 2 2 0 0 1 4 0M13.4 10.6l5.7-5.7",
  layers:
    "M12.8 2.2a2 2 0 0 0-1.6 0L2.6 6.1a1 1 0 0 0 0 1.8l8.6 3.9a2 2 0 0 0 1.6 0l8.6-3.9a1 1 0 0 0 0-1.8ZM22 17.6l-9.2 4.2a2 2 0 0 1-1.6 0L2 17.6M22 12.6l-9.2 4.2a2 2 0 0 1-1.6 0L2 12.6",
  github:
    "M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.1-1.3-.3-2.5-1-3.5.3-1.2.3-2.4 0-3.5 0 0-1 0-3 1.5a10.3 10.3 0 0 0-5.5 0C7.5 2 6.5 2 6.5 2a6.5 6.5 0 0 0 0 3.5A5.4 5.4 0 0 0 5.5 9c0 3.5 3 5.5 6 5.5-.4.5-.7 1-.8 1.6-.2.6-.3 1.3-.2 1.9v4M9 18c-4.5 2-5-2-7-2",
};

const ALIASES: Record<string, keyof typeof P> = {
  Users: "users",
  ShoppingCart: "cart",
  ShoppingBag: "bag",
  Store: "store",
  Truck: "truck",
  Receipt: "receipt",
  Tags: "tags",
  CreditCard: "card",
  Lock: "lock",
  LockKeyhole: "lock",
  Key: "key",
  KeyRound: "key",
  Shield: "shield",
  ShieldCheck: "shieldCheck",
  Search: "search",
  Eye: "eye",
  Target: "target",
  ChartLine: "chartLine",
  ChartColumn: "chartColumn",
  ChartPie: "chartPie",
  TrendingUp: "trending",
  Activity: "activity",
  Gauge: "gauge",
  Globe: "globe",
  MapPin: "mapPin",
  Plug: "plug",
  MessageCircle: "message",
  Mail: "mail",
  Phone: "phone",
  Mic: "mic",
  Volume2: "volume",
  Megaphone: "megaphone",
  Contact: "contact",
  Headset: "headset",
  LayoutTemplate: "layout",
  LayoutDashboard: "dashboard",
  AppWindow: "window",
  Monitor: "monitor",
  Table: "table",
  FileSpreadsheet: "table",
  Calendar: "calendar",
  BookOpen: "book",
  FileText: "file",
  ScanText: "scan",
  ClipboardCheck: "clipboard",
  ClipboardList: "clipboard",
  ListChecks: "list",
  Database: "database",
  HardDrive: "server",
  Server: "server",
  Cloud: "cloud",
  Container: "boxes",
  Boxes: "boxes",
  Blocks: "blocks",
  Code: "code",
  Braces: "braces",
  Terminal: "terminal",
  Cpu: "cpu",
  Bot: "bot",
  Brain: "brain",
  BrainCircuit: "brain",
  Atom: "flask",
  Sparkles: "sparkles",
  Zap: "zap",
  Workflow: "workflow",
  Webhook: "webhook",
  RefreshCw: "refresh",
  Repeat: "repeat",
  Rocket: "rocket",
  Lightbulb: "lightbulb",
  PenLine: "pen",
  Palette: "palette",
  MousePointer: "pointer",
  MousePointerClick: "pointer",
  Handshake: "handshake",
  Briefcase: "briefcase",
  Building2: "building",
  FlaskConical: "flask",
  Languages: "languages",
  Star: "star",
  Instagram: "instagram",
  Facebook: "message",
  Youtube: "play",
  Slack: "hash",
  Trello: "dashboard",
  Github: "github",
  Layers: "layers",
  // Solutions
  ShoppingBasket: "basket",
  Ruler: "ruler",
  Columns2: "columns",
  UserCheck: "userCheck",
  SlidersHorizontal: "slidersH",
  SlidersVertical: "slidersV",
  Filter: "filter",
  HeartHandshake: "heart",
  Tag: "tag",
  Bell: "bell",
  Wrench: "wrench",
  GraduationCap: "cap",
  Compass: "compass",
  CircleHelp: "help",
  Clock: "clock",
  Calculator: "calculator",
  Siren: "siren",
  Camera: "camera",
  Landmark: "landmark",
  Route: "route",
  FileUp: "fileUp",
  Inbox: "inbox",
  PanelsTopLeft: "panels",
  Settings: "settings",
  CircleCheck: "circleCheck",
  Play: "playTri",
  Map: "map",
  TriangleAlert: "alert",
  Link: "link",
  Fingerprint: "fingerprint",
  Radar: "radar",
};

export function apiIconPath(name: string) {
  return P[ALIASES[name.replace(/^Lu/, "")] ?? "sparkles"];
}

export function ApiIcon({
  name,
  ...props
}: SVGProps<SVGSVGElement> & { name: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d={apiIconPath(name)} />
    </svg>
  );
}
