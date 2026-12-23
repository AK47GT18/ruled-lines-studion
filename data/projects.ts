export interface ProjectSpec {
  label: string;
  value: string;
}

export interface ProjectDetail {
  slug: string;
  code: string;
  title: string;
  category: "Residential" | "Pavilion" | "Interior";
  location: string;
  year: string;
  area: string;
  budget: string;
  status: string;
  summary: string;
  architecturalStory: string[];
  materials: string;
  heroImage: string;
  gallery: {
    src: string;
    caption: string;
  }[];
  specs: ProjectSpec[];
}

export const PROJECTS_DATA: ProjectDetail[] = [
  {
    slug: "kuro-courtyard-pavilion",
    code: "PROJECT №85",
    title: "Kuro Courtyard Pavilion",
    category: "Residential",
    location: "Area 43, Lilongwe, Malawi",
    year: "2026",
    area: "484 m²",
    budget: "MWK 820,000,000",
    status: "Completed",
    summary:
      "A two-level cantilevered residence in Lilongwe sculpted from board-formed architectural concrete, blackened steel, and local mukwa timber around a tranquil reflecting court.",
    architecturalStory: [
      "Anchored into a quiet ridge in Area 43, Lilongwe, Kuro Courtyard Pavilion organizes daily living around a strict 1,200mm structural grid. A 6.4-meter upper volume cantilevers over the western terrace, framing Malawian sunset skies while shading the central water court.",
      "Floor-to-ceiling low-iron glazing dissolves the boundary between the mukwa-oak living pavilion and the basalt exterior deck. Concealed 2700K indirect cove lighting illuminates the timber soffits at dusk without visible fixtures.",
    ],
    materials: "Board-formed concrete, blackened steel & mukwa timber",
    heroImage: "/images/hero-house.jpg",
    gallery: [
      {
        src: "/images/hero-house.jpg",
        caption: "Twilight elevation showing the cantilevered upper timber volume",
      },
      {
        src: "/images/build-04-3d.jpg",
        caption: "Open-plan living pavilion with continuous timber & stone hearth",
      },
      {
        src: "/images/build-02-plan.jpg",
        caption: "Primary spatial axes and electronic floor plan drafting",
      },
    ],
    specs: [
      { label: "TOTAL AREA", value: "484 m²" },
      { label: "FLOORS", value: "2 + Roof Deck" },
      { label: "BEDROOMS", value: "3 Suites" },
      { label: "BATHROOMS", value: "4" },
      { label: "CEILING HEIGHT", value: "3.4 m – 6.8 m" },
      { label: "STRUCTURE", value: "Concrete & Blackened Steel" },
      { label: "COMPLETION", value: "2026" },
      { label: "ESTIMATED BUILD", value: "MWK 820M" },
    ],
  },
  {
    slug: "limestone-pool-villa",
    code: "PROJECT №82",
    title: "Mangochi Lakefront Villa",
    category: "Residential",
    location: "Mangochi, Malawi",
    year: "2025",
    area: "560 m²",
    budget: "MWK 950,000,000",
    status: "Completed",
    summary:
      "Crisp honed-limestone planes and deep cantilevered roof overhangs shelter an indoor-outdoor Lake Malawi residence arranged along a linear lap pool.",
    architecturalStory: [
      "Designed for breezy Lake Malawi living, Mangochi Lakefront Villa pairs ultra-slim bronze-anodized sliding glass doors with a 3.8-meter deep cantilevered roof canopy that modulates afternoon solar gain.",
      "Every room on the ground plane opens directly onto honed travertine paving that runs uninterrupted from the interior gallery out to the water edge.",
    ],
    materials: "Honed limestone, low-iron glass & cantilevered slab",
    heroImage: "/images/project-01.jpg",
    gallery: [
      {
        src: "/images/project-01.jpg",
        caption: "Corner glazing pocket and cantilevered limestone roof slab",
      },
      {
        src: "/images/build-05-finished.jpg",
        caption: "South terrace overlooking the geometric lap pool",
      },
      {
        src: "/images/build-04-3d.jpg",
        caption: "Interior living core with continuous timber flooring",
      },
    ],
    specs: [
      { label: "TOTAL AREA", value: "560 m²" },
      { label: "FLOORS", value: "2" },
      { label: "BEDROOMS", value: "4 Suites" },
      { label: "BATHROOMS", value: "5" },
      { label: "CEILING HEIGHT", value: "3.6 m" },
      { label: "STRUCTURE", value: "Post-Tensioned Concrete" },
      { label: "COMPLETION", value: "2025" },
      { label: "ESTIMATED BUILD", value: "MWK 950M" },
    ],
  },
  {
    slug: "cedar-basalt-living-atrium",
    code: "PROJECT №79",
    title: "Zomba Plateau Living Atrium",
    category: "Interior",
    location: "Zomba, Malawi",
    year: "2025",
    area: "340 m²",
    budget: "MWK 410,000,000",
    status: "Completed",
    summary:
      "An interior architectural transformation on Zomba Plateau uniting warm Mulanje cedar wall paneling, a monolithic basalt hearth, and full-height pocket steel glazing.",
    architecturalStory: [
      "Conceived as a calm sanctuary in Zomba's cool highland mist, this interior architecture commission strips back visual noise in favor of three honest materials: Mulanje cedar, split-face basalt, and matte blackened steel.",
      "A floating hearth anchors the central living zone while concealed perimeter air slots and recessed architectural luminaires preserve clean, unbroken ceiling planes.",
    ],
    materials: "Mulanje cedar, honed basalt & concealed lighting",
    heroImage: "/images/build-04-3d.jpg",
    gallery: [
      {
        src: "/images/build-04-3d.jpg",
        caption: "Primary living atrium with basalt fireplace and cedar cladding",
      },
      {
        src: "/images/studio-desk.jpg",
        caption: "Millwork shop drawings and spatial section studies",
      },
      {
        src: "/images/hero-house.jpg",
        caption: "Exterior garden court connection",
      },
    ],
    specs: [
      { label: "TOTAL AREA", value: "340 m²" },
      { label: "FLOORS", value: "1 + Mezzanine" },
      { label: "BEDROOMS", value: "3" },
      { label: "BATHROOMS", value: "3" },
      { label: "CEILING HEIGHT", value: "3.4 m" },
      { label: "STRUCTURE", value: "Steel & Timber Millwork" },
      { label: "COMPLETION", value: "2025" },
      { label: "ESTIMATED BUILD", value: "MWK 410M" },
    ],
  },
  {
    slug: "ridge-coastal-terrace",
    code: "PROJECT №74",
    title: "Nyika Ridge Terrace",
    category: "Residential",
    location: "Mzuzu, Malawi",
    year: "2024",
    area: "420 m²",
    budget: "MWK 740,000,000",
    status: "Completed",
    summary:
      "Stepped precast concrete volumes with glass-balustrade roof decks calibrated to capture panoramic northern Malawi highland views.",
    architecturalStory: [
      "Perched above the Mzuzu escarpment, Nyika Ridge Terrace steps gracefully down the natural slope in two interlocking volumes. An elevated roof terrace provides protected outdoor dining above the living pavilion.",
      "Powder-coated aluminum frames and triple-glazed panels ensure acoustic stillness and thermal comfort year-round.",
    ],
    materials: "Architectural precast concrete & bronze mullions",
    heroImage: "/images/build-05-finished.jpg",
    gallery: [
      {
        src: "/images/build-05-finished.jpg",
        caption: "Stepped upper terrace and water court",
      },
      {
        src: "/images/project-01.jpg",
        caption: "East pavilion terrace detail",
      },
      {
        src: "/images/build-01-site.jpg",
        caption: "Structural foundation and rebar grid during build",
      },
    ],
    specs: [
      { label: "TOTAL AREA", value: "420 m²" },
      { label: "FLOORS", value: "2 + Sky Deck" },
      { label: "BEDROOMS", value: "3 Suites" },
      { label: "BATHROOMS", value: "3.5" },
      { label: "CEILING HEIGHT", value: "3.2 m" },
      { label: "STRUCTURE", value: "Precast Concrete" },
      { label: "COMPLETION", value: "2024" },
      { label: "ESTIMATED BUILD", value: "MWK 740M" },
    ],
  },
  {
    slug: "north-bay-glass-curtain-hall",
    code: "PROJECT №71",
    title: "Blantyre Civic Curtain Hall",
    category: "Pavilion",
    location: "Blantyre, Malawi",
    year: "2024",
    area: "1,120 m²",
    budget: "MWK 1,450,000,000",
    status: "Completed",
    summary:
      "A rhythmic cultural and exhibition pavilion in Blantyre defined by vertical anodized solar louvers, long-span steel trusses, and a public concrete plaza.",
    architecturalStory: [
      "Blantyre Civic Curtain Hall brings civic openness to a central commercial corner. Deep vertical louvers act as kinetic sun-breakers across the double-height facade, casting ruled shadow lines across the interior atrium throughout the day.",
      "Exposed wide-flange diagonal bracing at the main entry signals the building's structural clarity.",
    ],
    materials: "Anodized aluminum louvers & structural steel frame",
    heroImage: "/images/build-03-frame.jpg",
    gallery: [
      {
        src: "/images/build-03-frame.jpg",
        caption: "West facade vertical solar louvers and plaza forecourt",
      },
      {
        src: "/images/build-01-site.jpg",
        caption: "Foundation slab and steel column anchor prep",
      },
      {
        src: "/images/build-02-plan.jpg",
        caption: "Structural grid & bay rhythm documentation",
      },
    ],
    specs: [
      { label: "TOTAL AREA", value: "1,120 m²" },
      { label: "FLOORS", value: "2 Double-Height" },
      { label: "SPAN", value: "14.2 m Clear Span" },
      { label: "FACADE", value: "Unitized Curtain Wall" },
      { label: "CEILING HEIGHT", value: "7.2 m" },
      { label: "STRUCTURE", value: "Braced Steel Frame" },
      { label: "COMPLETION", value: "2024" },
      { label: "ESTIMATED BUILD", value: "MWK 1.45B" },
    ],
  },
  {
    slug: "jackson-square-drafting-loft",
    code: "PROJECT №68",
    title: "Area 47 Drafting Studio",
    category: "Interior",
    location: "Area 47, Lilongwe, Malawi",
    year: "2024",
    area: "290 m²",
    budget: "MWK 240,000,000",
    status: "Completed",
    summary:
      "Ruled Lines Studio's own architectural atelier in Lilongwe: a daylight-filled drafting loft built around monolithic white layout tables and acoustic plaster.",
    architecturalStory: [
      "Occupying a serene corner plot in Area 47, Lilongwe, our studio loft pairs quiet white acoustic plaster surfaces with custom brushed-steel layout tables designed for reviewing physical scale models and large-format CAD sheets.",
      "North-facing clerestory windows wash the drafting tables in glare-free daylight from morning through dusk.",
    ],
    materials: "Acoustic plaster, brushed steel & mukwa worktables",
    heroImage: "/images/studio-desk.jpg",
    gallery: [
      {
        src: "/images/studio-desk.jpg",
        caption: "Principals reviewing elevation drawings on the main drafting table",
      },
      {
        src: "/images/build-02-plan.jpg",
        caption: "Hand-annotated architectural detail sheets",
      },
      {
        src: "/images/build-04-3d.jpg",
        caption: "Client material review lounge",
      },
    ],
    specs: [
      { label: "TOTAL AREA", value: "290 m²" },
      { label: "FLOORS", value: "1" },
      { label: "WORKSTATIONS", value: "16" },
      { label: "MODEL LAB", value: "Yes · CNC + Laser" },
      { label: "CEILING HEIGHT", value: "4.1 m" },
      { label: "STRUCTURE", value: "Timber & Steel" },
      { label: "COMPLETION", value: "2024" },
      { label: "ESTIMATED BUILD", value: "MWK 240M" },
    ],
  },
];

export function getProjectBySlug(slug: string): ProjectDetail | undefined {
  return PROJECTS_DATA.find((p) => p.slug === slug);
}
