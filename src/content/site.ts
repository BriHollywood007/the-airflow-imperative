export const siteUrl = "https://theairflowimperative.com";
/** Preview builds stay out of search indexes until the domain is connected. */
export const staging = true;
export const inbox = "contact@maxgrowthadvice.com";
export const reviewed = "December 3, 2026";

export const nav = [
  {
    label: "Airflow Basics",
    href: "/industrial-airflow/",
    children: [
      { label: "Why industrial airflow matters", href: "/industrial-airflow/" },
      { label: "What is an HVLS fan", href: "/hvls-fans/" },
    ],
  },
  {
    label: "Heat & People",
    href: "/heat-stress/",
    children: [
      { label: "Heat stress and safety", href: "/heat-stress/" },
      { label: "Productivity and comfort", href: "/productivity-retention/" },
      { label: "Inventory and moisture", href: "/inventory-moisture/" },
    ],
  },
  {
    label: "Energy & Winter",
    href: "/energy/",
    children: [
      { label: "Heating and cooling energy", href: "/energy/" },
      { label: "Winter destratification", href: "/winter-destratification/" },
    ],
  },
  {
    label: "Compare Fans",
    href: "/hvls-fans/compare/",
    children: [
      { label: "Compare 24-foot fans", href: "/hvls-fans/compare/" },
      { label: "IP ratings and VFDs", href: "/hvls-fans/ip-ratings-vfds/" },
    ],
  },
  { label: "Research", href: "/research/" },
] as const;

export const pages = [
  "/",
  "/industrial-airflow/",
  "/heat-stress/",
  "/productivity-retention/",
  "/inventory-moisture/",
  "/energy/",
  "/winter-destratification/",
  "/hvls-fans/",
  "/hvls-fans/compare/",
  "/hvls-fans/ip-ratings-vfds/",
  "/research/",
  "/about/",
  "/editorial-policy/",
  "/contact/",
];
