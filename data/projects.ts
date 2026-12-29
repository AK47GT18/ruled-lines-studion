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
  gallery: { src: string; caption: string }[];
  specs: ProjectSpec[];
}

export const PROJECTS_DATA: ProjectDetail[] = [
  {
    slug: "area-43-5-bedroom-renders",
    code: "PROJECT №01",
    title: "5-Bedroom Residence, Area 43",
    category: "Residential",
    location: "Area 43, Lilongwe · Malawi",
    year: "2026",
    area: "540 m²",
    budget: "MWK 680,000,000",
    status: "Design & 3D Visualization",
    summary:
      "A contemporary five-bedroom family residence in Area 43 pairing deep cantilevered eaves, floor-to-ceiling glazing, and a sheltered courtyard pool deck.",
    architecturalStory: [
      "Designed for an expansive low-density plot in Area 43, Lilongwe, this five-bedroom residence balances bold horizontal roof planes with shaded outdoor living terraces calibrated for Malawi's highveld sun.",
      "The ground floor organizes formal reception, double-height dining, and kitchen wings around a central entertaining courtyard, while the upper level houses private en-suite bedrooms overlooking landscaped gardens.",
    ],
    materials: "Rendered masonry, timber soffits, blackened aluminum glazing & stone cladding",
    heroImage: "/images/projects/area-43-5-bedroom-renders/01.webp",
    gallery: Array.from({ length: 28 }, (_, i) => {
      const n = String(i + 1).padStart(2, "0");
      return {
        src: `/images/projects/area-43-5-bedroom-renders/${n}.webp`,
        caption: `5-Bedroom Residence, Area 43 — Architectural view ${n}`,
      };
    }),
    specs: [
      { label: "Total Area", value: "540 m²" },
      { label: "Floors", value: "2 Levels" },
      { label: "Bedrooms", value: "5 En-Suite" },
      { label: "Location", value: "Area 43, Lilongwe" },
      { label: "Deliverables", value: "3D BIM & Full Renders" },
      { label: "Year", value: "2026" },
    ],
  },
  {
    slug: "area-43-4-bedroom-house-without-swimming-pool",
    code: "PROJECT №02",
    title: "4-Bedroom House, Area 43",
    category: "Residential",
    location: "Area 43, Lilongwe · Malawi",
    year: "2026",
    area: "410 m²",
    budget: "MWK 490,000,000",
    status: "Design & Construction Documentation",
    summary:
      "A four-bedroom contemporary residence in Area 43 prioritizing generous landscaped lawns, natural cross-ventilation, and crisp ruled-line geometry.",
    architecturalStory: [
      "Conceived for a client seeking expansive garden lawns in place of a pool court, this four-bedroom home opens its main living pavilion directly onto shaded verandas and native planting.",
      "Full 3D BIM coordination resolved structural overhangs, rainwater harvesting channels, and solar orientation before construction documentation.",
    ],
    materials: "Smooth plaster, warm timber louvers, dark standing-seam roof & aluminum frames",
    heroImage: "/images/projects/area-43-4-bedroom-house-without-swimming-pool/02.webp",
    gallery: Array.from({ length: 31 }, (_, i) => i + 1)
      .filter((idx) => idx !== 14 && idx !== 15)
      .map((idx, order) => {
        const n = String(idx).padStart(2, "0");
        const label = String(order + 1).padStart(2, "0");
        return {
          src: `/images/projects/area-43-4-bedroom-house-without-swimming-pool/${n}.webp`,
          caption: `4-Bedroom House, Area 43 — View ${label}`,
        };
      }),
    specs: [
      { label: "Total Area", value: "410 m²" },
      { label: "Floors", value: "2 Levels" },
      { label: "Bedrooms", value: "4 Bedrooms" },
      { label: "Location", value: "Area 43, Lilongwe" },
      { label: "Deliverables", value: "CAD, 3D BIM & Renders" },
      { label: "Year", value: "2026" },
    ],
  },
  {
    slug: "commercial-building-in-area-43",
    code: "PROJECT №03",
    title: "Proposed Commercial Building, Area 43",
    category: "Pavilion",
    location: "Area 43, Lilongwe · Malawi",
    year: "2026",
    area: "1,120 m²",
    budget: "MWK 1,450,000,000",
    status: "Concept & Visualization",
    summary:
      "A multi-level commercial and mixed-use building in Area 43 featuring a rhythmic brise-soleil facade, double-height retail frontage, and shaded parking forecourt.",
    architecturalStory: [
      "Positioned along a primary arterial corridor in Area 43, this commercial commission brings disciplined structural grids and high-performance solar shading to contemporary office and retail spaces.",
      "Deep recessed glazing and vertical louver fins cut western heat gain while establishing a crisp, recognizable street presence.",
    ],
    materials: "Architectural concrete, perforated metal screens, curtain-wall glazing & composite panels",
    heroImage: "/images/projects/commercial-building-in-area-43/02.webp",
    gallery: Array.from({ length: 5 }, (_, i) => {
      const n = String(i + 1).padStart(2, "0");
      return {
        src: `/images/projects/commercial-building-in-area-43/${n}.webp`,
        caption: `Proposed Commercial Building, Area 43 — Elevation & perspective ${n}`,
      };
    }),
    specs: [
      { label: "Total Area", value: "1,120 m²" },
      { label: "Floors", value: "3 Levels" },
      { label: "Typology", value: "Commercial & Retail" },
      { label: "Location", value: "Area 43, Lilongwe" },
      { label: "Structure", value: "Reinforced Concrete Frame" },
      { label: "Year", value: "2026" },
    ],
  },
  {
    slug: "mr-nyasulu-interior-offices",
    code: "PROJECT №04",
    title: "Executive Office Interior Design, Lilongwe",
    category: "Interior",
    location: "Lilongwe · Malawi",
    year: "2025",
    area: "280 m²",
    budget: "MWK 195,000,000",
    status: "Completed Interior Architecture",
    summary:
      "Executive office interior transformation uniting fluted timber acoustic paneling, matte blackened partitions, and 2700K indirect architectural lighting.",
    architecturalStory: [
      "Designed for focused executive workflows and client briefings, this office interior design strips back visual clutter in favor of warm timber joinery, glazed acoustic meeting rooms, and concealed linear illumination.",
      "Custom reception desks and integrated storage walls were detailed to millimeter tolerances in our CAD workflow.",
    ],
    materials: "Fluted hardwood veneer, acoustic glazing, terrazzo flooring & matte black steel",
    heroImage: "/images/projects/mr-nyasulu-interior-offices/01.webp",
    gallery: Array.from({ length: 12 }, (_, i) => {
      const n = String(i + 1).padStart(2, "0");
      return {
        src: `/images/projects/mr-nyasulu-interior-offices/${n}.webp`,
        caption: `Executive Office Interior Design, Lilongwe — Interior view ${n}`,
      };
    }),
    specs: [
      { label: "Total Area", value: "280 m²" },
      { label: "Zones", value: "Reception, Boardroom & Suites" },
      { label: "Typology", value: "Executive Interior" },
      { label: "Lighting", value: "2700K Concealed Linear" },
      { label: "Location", value: "Lilongwe, Malawi" },
      { label: "Year", value: "2025" },
    ],
  },
  {
    slug: "p-and-l-kusani-chitedze-4-bedroom-house",
    code: "PROJECT №05",
    title: "4-Bedroom Family Home, Chitedze",
    category: "Residential",
    location: "Chitedze, Lilongwe · Malawi",
    year: "2026",
    area: "390 m²",
    budget: "MWK 420,000,000",
    status: "Design & 3D Visualization",
    summary:
      "A four-bedroom contemporary residence in Chitedze organized around sheltered verandas, clean cantilevered roof slabs, and indoor-outdoor family living.",
    architecturalStory: [
      "Tailored for a serene semi-rural plot in Chitedze, this four-bedroom home pairs crisp white plaster volumes with natural stone accents and deep shaded terraces.",
      "Each wing is zoned for privacy while maintaining direct visual and spatial continuity to the central garden.",
    ],
    materials: "Textured plaster, stacked slate cladding, dark aluminum windows & timber soffits",
    heroImage: "/images/projects/p-and-l-kusani-chitedze-4-bedroom-house/01.webp",
    gallery: Array.from({ length: 25 }, (_, i) => {
      const n = String(i + 1).padStart(2, "0");
      return {
        src: `/images/projects/p-and-l-kusani-chitedze-4-bedroom-house/${n}.webp`,
        caption: `4-Bedroom Family Home, Chitedze — View ${n}`,
      };
    }),
    specs: [
      { label: "Total Area", value: "390 m²" },
      { label: "Floors", value: "1 + Split Pavilion" },
      { label: "Bedrooms", value: "4 Bedrooms" },
      { label: "Location", value: "Chitedze, Lilongwe" },
      { label: "Deliverables", value: "CAD, BIM & 3D Renders" },
      { label: "Year", value: "2026" },
    ],
  },
  {
    slug: "bridget-area-43-4-bedroom-house-images",
    code: "PROJECT №06",
    title: "4-Bedroom Contemporary Residence, Area 43",
    category: "Residential",
    location: "Area 43, Lilongwe · Malawi",
    year: "2025",
    area: "430 m²",
    budget: "MWK 510,000,000",
    status: "Design & Visualization",
    summary:
      "A sculptural four-bedroom residence in Area 43 featuring double-height glazing, warm timber accents, and a private rear entertaining terrace.",
    architecturalStory: [
      "This four-bedroom residence in Area 43 explores crisp interlocking volumes that frame morning light into the kitchen and living spaces while shielding western facades.",
      "Detailed exterior and interior visualizations allowed every material junction and lighting fixture to be signed off prior to site mobilization.",
    ],
    materials: "Monolithic render, cedar slats, charcoal roof fascia & low-iron glazing",
    heroImage: "/images/projects/bridget-area-43-4-bedroom-house-images/01.webp",
    gallery: Array.from({ length: 20 }, (_, i) => {
      const n = String(i + 1).padStart(2, "0");
      return {
        src: `/images/projects/bridget-area-43-4-bedroom-house-images/${n}.webp`,
        caption: `4-Bedroom Contemporary Residence, Area 43 — View ${n}`,
      };
    }),
    specs: [
      { label: "Total Area", value: "430 m²" },
      { label: "Floors", value: "2 Levels" },
      { label: "Bedrooms", value: "4 Bedrooms" },
      { label: "Location", value: "Area 43, Lilongwe" },
      { label: "Deliverables", value: "Full Architectural Package" },
      { label: "Year", value: "2025" },
    ],
  },
  {
    slug: "felix-3-bedroom-house",
    code: "PROJECT №07",
    title: "3-Bedroom House, Lilongwe",
    category: "Residential",
    location: "Lilongwe · Malawi",
    year: "2025",
    area: "265 m²",
    budget: "MWK 285,000,000",
    status: "Completed Design",
    summary:
      "A compact yet expressive three-bedroom residence built around efficient structural spans, sheltered entry porches, and sunlit open-plan living.",
    architecturalStory: [
      "This three-bedroom house proves that disciplined architectural proportion works at every scale—maximizing natural light, storage efficiency, and outdoor veranda space on a compact urban plot.",
      "Clean structural lines reduce formwork complexity and keep construction budgets predictable.",
    ],
    materials: "Painted masonry, steel pergola, timber trim & porcelain tilework",
    heroImage: "/images/projects/felix-3-bedroom-house/01.webp",
    gallery: Array.from({ length: 17 }, (_, i) => {
      const n = String(i + 1).padStart(2, "0");
      return {
        src: `/images/projects/felix-3-bedroom-house/${n}.webp`,
        caption: `3-Bedroom House, Lilongwe — View ${n}`,
      };
    }),
    specs: [
      { label: "Total Area", value: "265 m²" },
      { label: "Floors", value: "1 Level" },
      { label: "Bedrooms", value: "3 Bedrooms" },
      { label: "Location", value: "Lilongwe, Malawi" },
      { label: "Deliverables", value: "CAD & 3D Renders" },
      { label: "Year", value: "2025" },
    ],
  },
  {
    slug: "3-bedroom-flats-in-nyambadwe-blantyre",
    code: "PROJECT №08",
    title: "3-Bedroom Flats, Nyambadwe",
    category: "Residential",
    location: "Nyambadwe, Blantyre · Malawi",
    year: "2025",
    area: "760 m²",
    budget: "MWK 840,000,000",
    status: "Multi-Unit Development",
    summary:
      "A contemporary multi-unit residential block of three-bedroom apartments in Nyambadwe, Blantyre, featuring private recessed balconies and articulated facade screens.",
    architecturalStory: [
      "Designed for a sloped site in Nyambadwe, Blantyre, this multi-family apartment development stacks spacious three-bedroom flats with generous cross-ventilation and private outdoor terraces.",
      "Uniform structural bays optimize reinforced concrete construction while giving each apartment acoustic privacy and abundant daylight.",
    ],
    materials: "Reinforced concrete, textured render, aluminum balustrades & timber louvers",
    heroImage: "/images/projects/3-bedroom-flats-in-nyambadwe-blantyre/01.webp",
    gallery: Array.from({ length: 10 }, (_, i) => {
      const n = String(i + 1).padStart(2, "0");
      return {
        src: `/images/projects/3-bedroom-flats-in-nyambadwe-blantyre/${n}.webp`,
        caption: `3-Bedroom Flats, Nyambadwe — View ${n}`,
      };
    }),
    specs: [
      { label: "Total Area", value: "760 m²" },
      { label: "Typology", value: "Multi-Unit Flats" },
      { label: "Unit Mix", value: "3-Bedroom Apartments" },
      { label: "Location", value: "Nyambadwe, Blantyre" },
      { label: "Structure", value: "Reinforced Concrete" },
      { label: "Year", value: "2025" },
    ],
  },
  {
    slug: "2-bedroom-and-1-bedroom-semi-detached-in-chileka-blantyr",
    code: "PROJECT №09",
    title: "2- & 1-Bedroom Semi-Detached Homes, Chileka",
    category: "Residential",
    location: "Chileka, Blantyre · Malawi",
    year: "2025",
    area: "310 m²",
    budget: "MWK 240,000,000",
    status: "Design & Construction Documentation",
    summary:
      "A smart semi-detached housing pair combining a two-bedroom unit and a one-bedroom unit in Chileka, Blantyre, under one unified contemporary roofline.",
    architecturalStory: [
      "Created for rental yield and flexible family living in Chileka, Blantyre, the semi-detached pair shares a central acoustic party wall while giving each residence its own private entry court and veranda.",
      "Clean roof geometry and repeatable window schedules keep material waste low during build.",
    ],
    materials: "Rendered brick, dark corrugated metal roof, steel casements & paved courts",
    heroImage: "/images/projects/2-bedroom-and-1-bedroom-semi-detached-in-chileka-blantyr/01.webp",
    gallery: Array.from({ length: 7 }, (_, i) => {
      const n = String(i + 1).padStart(2, "0");
      return {
        src: `/images/projects/2-bedroom-and-1-bedroom-semi-detached-in-chileka-blantyr/${n}.webp`,
        caption: `2- & 1-Bedroom Semi-Detached Homes, Chileka — View ${n}`,
      };
    }),
    specs: [
      { label: "Total Area", value: "310 m²" },
      { label: "Configuration", value: "2-Bed + 1-Bed Semi-Detached" },
      { label: "Location", value: "Chileka, Blantyre" },
      { label: "Floors", value: "1 Level" },
      { label: "Deliverables", value: "CAD & 3D Renders" },
      { label: "Year", value: "2025" },
    ],
  },
  {
    slug: "mwatatata-primary-school-luwinga-mzuzu",
    code: "PROJECT №10",
    title: "Mwatatata Primary School, Luwinga",
    category: "Pavilion",
    location: "Luwinga, Mzuzu · Malawi",
    year: "2025",
    area: "1,480 m²",
    budget: "MWK 1,180,000,000",
    status: "Institutional Masterplan",
    summary:
      "An educational campus masterplan in Luwinga, Mzuzu featuring naturally ventilated classroom pavilions, shaded walkways, and a central assembly courtyard.",
    architecturalStory: [
      "Designed for Mwatatata Primary School in Luwinga, Mzuzu, the campus breaks traditional institutional blocks into human-scaled classroom pavilions linked by covered colonnades.",
      "High clerestory louvers and deep roof overhangs maintain comfortable classroom temperatures year-round without mechanical cooling.",
    ],
    materials: "Facebrick, exposed steel trusses, long-span roofing & permeable courtyard paving",
    heroImage: "/images/projects/mwatatata-primary-school-luwinga-mzuzu/01.webp",
    gallery: Array.from({ length: 10 }, (_, i) => {
      const n = String(i + 1).padStart(2, "0");
      return {
        src: `/images/projects/mwatatata-primary-school-luwinga-mzuzu/${n}.webp`,
        caption: `Mwatatata Primary School, Luwinga — Campus view ${n}`,
      };
    }),
    specs: [
      { label: "Campus Area", value: "1,480 m²" },
      { label: "Typology", value: "Educational Campus" },
      { label: "Location", value: "Luwinga, Mzuzu" },
      { label: "Ventilation", value: "Passive Clerestory" },
      { label: "Deliverables", value: "Masterplan & 3D BIM" },
      { label: "Year", value: "2025" },
    ],
  },
  {
    slug: "balaka-landscape-design",
    code: "PROJECT №11",
    title: "Landscape Architecture Masterplan, Balaka",
    category: "Pavilion",
    location: "Balaka · Malawi",
    year: "2025",
    area: "2,400 m²",
    budget: "MWK 165,000,000",
    status: "Landscape Architecture",
    summary:
      "A comprehensive landscape architecture masterplan in Balaka integrating drought-tolerant native planting, shaded pergolas, stone walkways, and outdoor gathering courts.",
    architecturalStory: [
      "Tailored to Balaka's warm climate, this landscape commission structures exterior space with crisp hardscape axes, permeable stone terraces, and drought-resilient Malawian flora.",
      "Timber pergolas and low architectural lighting extend usability into the evening hours.",
    ],
    materials: "Natural quarry stone, treated timber pergolas, gravel courts & native plantings",
    heroImage: "/images/projects/balaka-landscape-design/01.webp",
    gallery: Array.from({ length: 15 }, (_, i) => {
      const n = String(i + 1).padStart(2, "0");
      return {
        src: `/images/projects/balaka-landscape-design/${n}.webp`,
        caption: `Landscape Architecture Masterplan, Balaka — Landscape view ${n}`,
      };
    }),
    specs: [
      { label: "Site Area", value: "2,400 m²" },
      { label: "Typology", value: "Landscape & Hardscaping" },
      { label: "Location", value: "Balaka, Malawi" },
      { label: "Features", value: "Pergolas, Courts & Planting" },
      { label: "Deliverables", value: "Landscape Masterplan & 3D" },
      { label: "Year", value: "2025" },
    ],
  },
  {
    slug: "illusions-final-images",
    code: "PROJECT №12",
    title: "Hospitality & Lounge Spatial Design, Lilongwe",
    category: "Pavilion",
    location: "Lilongwe · Malawi",
    year: "2026",
    area: "950 m²",
    budget: "MWK 1,250,000,000",
    status: "Hospitality & Spatial Visualization",
    summary:
      "A high-impact hospitality and entertainment venue combining dramatic architectural lighting, sculpted ceiling geometries, and bespoke lounge zones.",
    architecturalStory: [
      "This hospitality and lounge spatial design presents a full interior-exterior architectural visualization package where dramatic dark planes meet warm amber and orange linear illumination.",
      "Fifty-two high-resolution renders document every guest arrival sequence, bar counter, VIP lounge, and facade angle.",
    ],
    materials: "Matte black steel, architectural timber, backlit stone & acoustic wall panels",
    heroImage: "/images/projects/illusions-final-images/01.webp",
    gallery: Array.from({ length: 52 }, (_, i) => {
      const n = String(i + 1).padStart(2, "0");
      return {
        src: `/images/projects/illusions-final-images/${n}.webp`,
        caption: `Hospitality & Lounge Spatial Design, Lilongwe — Spatial view ${n}`,
      };
    }),
    specs: [
      { label: "Total Area", value: "950 m²" },
      { label: "Typology", value: "Hospitality & Pavilion" },
      { label: "Location", value: "Lilongwe, Malawi" },
      { label: "Visuals", value: "52 Architectural Renders" },
      { label: "Lighting", value: "Dynamic Linear & Cove" },
      { label: "Year", value: "2026" },
    ],
  },
  {
    slug: "3-bedroom-house-design-nalikule",
    code: "PROJECT №13",
    title: "3-Bedroom House, Nalikule",
    category: "Residential",
    location: "Nalikule, Lilongwe · Malawi",
    year: "2026",
    area: "240 m²",
    budget: "MWK 275,000,000",
    status: "Design & 3D Visualization",
    summary:
      "A crisp three-bedroom contemporary residence in Nalikule pairing warm facebrick piers, white geometric framing bands, charcoal fascias, and full-height glazing around a sheltered entry veranda.",
    architecturalStory: [
      "Designed for a quiet residential plot in Nalikule, Lilongwe, this three-bedroom home resolves all four elevations with strong horizontal ruled lines, stepped relief wall panels, and warm terracotta brick accents.",
      "Fifteen daytime and twilight renders document the full 360° envelope—including cantilevered porch steps, perimeter landscaping, boundary wall integration, and warm indirect LED step and parapet lighting at night.",
    ],
    materials: "Smooth render, facebrick piers, charcoal fascia bands, black aluminum glazing & tiled veranda steps",
    heroImage: "/images/projects/3-bedroom-house-design-nalikule/01.webp",
    gallery: Array.from({ length: 15 }, (_, i) => {
      const n = String(i + 1).padStart(2, "0");
      const timeLabel = i >= 10 ? "Night view" : "Architectural view";
      return {
        src: `/images/projects/3-bedroom-house-design-nalikule/${n}.webp`,
        caption: `3-Bedroom House, Nalikule — ${timeLabel} ${n}`,
      };
    }),
    specs: [
      { label: "Total Area", value: "240 m²" },
      { label: "Floors", value: "1 Level" },
      { label: "Bedrooms", value: "3 Bedrooms" },
      { label: "Location", value: "Nalikule, Lilongwe" },
      { label: "Visuals", value: "15 Day & Night Renders" },
      { label: "Year", value: "2026" },
    ],
  },
];

export function getProjectBySlug(slug: string): ProjectDetail | undefined {
  return PROJECTS_DATA.find((project) => project.slug === slug);
}
