export type FanRow = {
  model: string;
  cfm: number;
  cfmLabel: string;
  cfmNote?: string;
  energy: string;
  energyNote: string;
  electricalWarranty: string;
  airflowSource: string;
  airflowHref: string;
  warrantySource: string;
  warrantyHref: string;
  confirm: string;
};

export const comparisonDate = "December 3, 2026";

export const fans: FanRow[] = [
  {
    model: "Greenheck DS-6-24-LV",
    cfm: 281700,
    cfmLabel: "281,700",
    cfmNote: "HV variant: 276,000 CFM.",
    energy: "2,084 W",
    energyNote: "67 RPM. January 2026 catalog. HV variant: 2,052 W.",
    electricalWarranty:
      "1 year electrical, including the motor, VFD, and wiring. U.S. November 2025 statement. Mechanical coverage is listed separately at 10 years.",
    airflowSource: "Greenheck performance catalog",
    airflowHref: "https://amcaconnectstorage.blob.core.windows.net/",
    warrantySource: "Greenheck warranty statement",
    warrantyHref: "https://content.greenheck.com/",
    confirm: "Obtain the enclosure rating for the configured equipment. Quote confirmation needed.",
  },
  {
    model: "Big Ass Fans Powerfoil X4",
    cfm: 271603,
    cfmLabel: "271,603",
    energy: "2,136 W",
    energyNote: "62 RPM, 200–240 V three-phase. December 2025 catalog.",
    electricalWarranty:
      "7 years electrical with qualifying third-party installation, or 15 years electrical with qualifying factory installation. Electrical includes the VFD. January 2026 U.S. terms. The product page lists IP56. Mechanical coverage is 15 years, and labor is 1 year for eligible non-residential installations.",
    airflowSource: "Big Ass Fans performance catalog",
    airflowHref: "https://amcaconnectstorage.blob.core.windows.net/",
    warrantySource: "Powerfoil X4 page and warranty statement",
    warrantyHref: "https://bigassfans.com/powerfoil-x4-hvls-fan/",
    confirm: "Confirm the rated assembly and enclosure on the quote.",
  },
  {
    model: "Rite-Hite Revolution",
    cfm: 245082,
    cfmLabel: "245,082",
    cfmNote: "400–480 V three-phase catalog point: 241,355 CFM.",
    energy: "1,245 W",
    energyNote: "46.5 RPM, 200–240 V single-phase. April 2025 catalog. The 400–480 V three-phase point is 1,289 W.",
    electricalWarranty: "Published legacy U.S. terms show 3 years for the motor and electrical controls.",
    airflowSource: "Rite-Hite performance catalog",
    airflowHref: "https://amcaconnectstorage.blob.core.windows.net/",
    warrantySource: "Rite-Hite published legacy warranty",
    warrantyHref: "https://www.ritehite.com/",
    confirm: "Confirm current drive, parts, labor, and installed enclosure terms for the exact model. Quote confirmation needed.",
  },
  {
    model: "Hunter Industrial Titan",
    cfm: 213878,
    cfmLabel: "213,878",
    energy: "1,219 W",
    energyNote: "64 RPM, 200–240 V three-phase. March 2024 catalog.",
    electricalWarranty:
      "Manufacturer documents differ by revision and installation terms. One older specification lists 10-year VFD parts coverage. Another lists 15-year controller parts with factory installation, 7-year parts without it, and 1-year labor.",
    airflowSource: "Hunter Industrial performance catalog",
    airflowHref: "https://amcaconnectstorage.blob.core.windows.net/",
    warrantySource: "Hunter warranty hub",
    warrantyHref: "https://industrialfans.hunterfan.com/pages/warranty-statement",
    confirm: "Confirm the quote-specific VFD, controller, motor terms, and enclosure option. Quote confirmation needed.",
  },
].sort((a, b) => b.cfm - a.cfm);
