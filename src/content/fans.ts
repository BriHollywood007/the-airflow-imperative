export type FanRow = {
  model: string;
  airflow: string;
  airflowSource: string;
  airflowHref: string;
  warranty: string;
  warrantySource: string;
  warrantyHref: string;
  confirm: string;
};

export const comparisonDate = "December 3, 2026";

export const fans: FanRow[] = [
  {
    model: "Big Ass Fans Powerfoil X4",
    airflow: "271,603 CFM at 2,136 W and 62 RPM, 200–240 V three-phase, December 2025 catalog",
    airflowSource: "Big Ass Fans performance catalog",
    airflowHref: "https://amcaconnectstorage.blob.core.windows.net/",
    warranty:
      "January 2026 U.S. terms: 15 years mechanical, 7 years electrical with qualifying third-party installation or 15 years with qualifying factory installation, and 1 year labor for eligible non-residential installations. Electrical includes the VFD. The product page lists IP56.",
    warrantySource: "Powerfoil X4 page and warranty statement",
    warrantyHref: "https://bigassfans.com/powerfoil-x4-hvls-fan/",
    confirm: "Confirm the rated assembly and enclosure on the quote.",
  },
  {
    model: "Greenheck DS-6-24-LV",
    airflow: "281,700 CFM at 2,084 W and 67 RPM, January 2026 catalog. HV variant: 276,000 CFM at 2,052 W.",
    airflowSource: "Greenheck performance catalog",
    airflowHref: "https://amcaconnectstorage.blob.core.windows.net/",
    warranty: "U.S. November 2025 statement: 1 year electrical including motor, VFD and wiring, 10 years mechanical.",
    warrantySource: "Greenheck warranty statement",
    warrantyHref: "https://content.greenheck.com/",
    confirm: "Obtain the enclosure rating for the configured equipment. Quote confirmation needed.",
  },
  {
    model: "Hunter Industrial Titan",
    airflow: "213,878 CFM at 1,219 W and 64 RPM, 200–240 V three-phase, March 2024 catalog",
    airflowSource: "Hunter Industrial performance catalog",
    airflowHref: "https://amcaconnectstorage.blob.core.windows.net/",
    warranty:
      "Manufacturer documents differ by revision and installation terms. One older specification lists 10-year VFD parts coverage. Another lists 15-year controller parts with factory installation, 7-year parts without it, and 1-year labor.",
    warrantySource: "Hunter warranty hub",
    warrantyHref: "https://industrialfans.hunterfan.com/pages/warranty-statement",
    confirm: "Confirm the quote-specific VFD, controller, motor terms, and enclosure option. Quote confirmation needed.",
  },
  {
    model: "Rite-Hite Revolution",
    airflow:
      "245,082 CFM at 1,245 W and 46.5 RPM, 200–240 V single-phase. 400–480 V three-phase: 241,355 CFM at 1,289 W. April 2025 catalog.",
    airflowSource: "Rite-Hite performance catalog",
    airflowHref: "https://amcaconnectstorage.blob.core.windows.net/",
    warranty: "Published legacy U.S. terms show 3 years for motor and electrical controls.",
    warrantySource: "Rite-Hite published legacy warranty",
    warrantyHref: "https://www.ritehite.com/",
    confirm: "Confirm current drive, parts, labor, and installed enclosure terms for the exact model. Quote confirmation needed.",
  },
];
