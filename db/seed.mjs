import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";

const cwd = process.cwd();
const manifestPath = path.join(cwd, "data", "project-manifest.json");
const rawManifest = JSON.parse(await fs.readFile(manifestPath, "utf8"));

const escPg = (val) => String(val ?? "").replace(/'/g, "''");
const escMy = (val) =>
  String(val ?? "")
    .replace(/\\/g, "\\\\")
    .replace(/'/g, "''");

const TITLE_MAP = {
  "area-43-5-bedroom-renders": "5-Bedroom Residence, Area 43",
  "area-43-4-bedroom-house-without-swimming-pool": "4-Bedroom House, Area 43",
  "commercial-building-in-area-43": "Proposed Commercial Building, Area 43",
  "mr-nyasulu-interior-offices": "Executive Office Interior Design, Lilongwe",
  "p-and-l-kusani-chitedze-4-bedroom-house": "4-Bedroom Family Home, Chitedze",
  "bridget-area-43-4-bedroom-house-images":
    "4-Bedroom Contemporary Residence, Area 43",
  "felix-3-bedroom-house": "3-Bedroom House, Lilongwe",
  "3-bedroom-flats-in-nyambadwe-blantyre": "3-Bedroom Flats, Nyambadwe",
  "2-bedroom-and-1-bedroom-semi-detached-in-chileka-blantyr":
    "2- & 1-Bedroom Semi-Detached Homes, Chileka",
  "mwatatata-primary-school-luwinga-mzuzu":
    "Mwatatata Primary School, Luwinga",
  "balaka-landscape-design": "Landscape Architecture Masterplan, Balaka",
  "illusions-final-images": "Hospitality & Lounge Spatial Design, Lilongwe",
  "3-bedroom-house-design-nalikule": "3-Bedroom House, Nalikule",
};

const inferCategory = (name) => {
  const upper = name.toUpperCase();
  if (upper.includes("INTERIOR") || upper.includes("OFFICE")) return "Interior";
  if (
    upper.includes("COMMERCIAL") ||
    upper.includes("SCHOOL") ||
    upper.includes("LANDSCAPE") ||
    upper.includes("ILLUSIONS")
  ) {
    return "Pavilion";
  }
  return "Residential";
};

const inferLocation = (name) => {
  const upper = name.toUpperCase();
  if (upper.includes("NYAMBADWE")) return "Nyambadwe, Blantyre · Malawi";
  if (upper.includes("CHILEKA")) return "Chileka, Blantyre · Malawi";
  if (upper.includes("MZUZU") || upper.includes("LUWINGA")) {
    return "Luwinga, Mzuzu · Malawi";
  }
  if (upper.includes("BALAKA")) return "Balaka · Malawi";
  if (upper.includes("NALIKULE")) return "Nalikule, Lilongwe · Malawi";
  if (upper.includes("CHITEDZE")) return "Chitedze, Lilongwe · Malawi";
  if (upper.includes("AREA 43")) return "Area 43, Lilongwe · Malawi";
  return "Lilongwe · Malawi";
};

const team = [
  {
    name: "Tamanda Yuna Msiska",
    role: "Team Lead",
    focus: "360 Design & Architectural Direction",
    image: "/images/Tamanda_Yuna_Msiska_Team_Lead.jpg",
  },
  {
    name: "Justina Botha",
    role: "Project Manager",
    focus: "Client Delivery & Scheduling",
    image: "/images/Justina_Botha_Project_Manager.jpg",
  },
  {
    name: "Tayamika Alfazema",
    role: "Site Engineer",
    focus: "Site Supervision & Quality Control",
    image: "/images/Tayamika_Alfazema_Site_Engineer.jpg",
  },
  {
    name: "Mercy Simfukwe",
    role: "Accountant",
    focus: "Studio Finance & Procurement",
    image: "/images/Mercy_Simfukwe_Accountant.jpg",
  },
];

const services = [
  {
    num: "01",
    title: "Architectural Design",
    tagline: "Residential, Commercial & Institutional",
    description:
      "We design complete exterior envelopes—all elevations, not just the street face. Every building is resolved to provoke a reaction from every angle.",
    deliverables: [
      "Residential, Commercial & Institutional",
      "All-Elevation Exterior Envelopes",
      "Design Consulting & Concept Development",
    ],
    image: "/images/projects/area-43-5-bedroom-renders/05.webp",
  },
  {
    num: "02",
    title: "Interior Architecture & Space Planning",
    tagline: "Inside & Outside Speaking One Language",
    description:
      "We integrate interior architecture and exterior design from day one so your interiors never feel like a separate building.",
    deliverables: [
      "Interior Architecture & Space Planning",
      "Custom Millwork & Lighting Integration",
      "Material & Finish Continuity",
    ],
    image: "/images/projects/mr-nyasulu-interior-offices/04.webp",
  },
  {
    num: "03",
    title: "Exterior, Façade & Boundary Design",
    tagline: "Walls, Gates, Driveways & Elevations",
    description:
      "Nothing is an afterthought—where the fence gets as much thought as the façade. Boundary walls, gates, driveways, and exterior elevations resolved together.",
    deliverables: [
      "Exterior & Façade Design",
      "Boundary, Fence & Gate Design",
      "Driveway & Arrival Sequencing",
    ],
    image:
      "/images/projects/area-43-4-bedroom-house-without-swimming-pool/03.webp",
  },
  {
    num: "04",
    title: "Landscape, Documentation & Supervision",
    tagline: "From First Sketch to Site Handover",
    description:
      "Landscape and site design backed by precise ruled-line construction documentation and site supervision so contractors build exactly what was designed.",
    deliverables: [
      "Landscape & Site Design",
      "Construction Documentation (CAD)",
      "Site Supervision & Quality Control",
    ],
    image: "/images/projects/balaka-landscape-design/02.webp",
  },
];

// Deterministic UUID helper so re-running seeds is idempotent
const detUuid = (seedStr) => {
  const hash = crypto.createHash("sha256").update(seedStr).digest("hex");
  return `${hash.slice(0, 8)}-${hash.slice(8, 12)}-4${hash.slice(13, 16)}-a${hash.slice(17, 20)}-${hash.slice(20, 32)}`;
};

// ---------------- PostgreSQL Seed ----------------
const pgLines = [
  "-- ============================================================================",
  "-- Ruled Lines Studio — PostgreSQL Seed Data (Generated by db/seed.mjs)",
  "-- Run after db/migrations/postgres/001_init.sql",
  "-- ============================================================================",
  "",
  "BEGIN;",
  "",
];

pgLines.push("-- Projects & Gallery Images");
let totalGalleryCount = 0;

rawManifest.forEach((item, idx) => {
  const projId = detUuid(`project:${item.slug}`);
  const title = TITLE_MAP[item.slug] || item.folderName.trim();
  const category = inferCategory(title);
  const location = inferLocation(title);
  const hero = item.images[0] || "";
  const summary = `360 design project in ${location} — ${title}.`;

  pgLines.push(
    `INSERT INTO projects (id, slug, code, title, category, location, year, area, status, summary, architectural_story, materials, hero_image, specs, sort_order, is_featured)`,
    `VALUES ('${projId}', '${escPg(item.slug)}', '', '${escPg(title)}', '${category}', '${escPg(location)}', '2026', 'TBD', 'Published', '${escPg(summary)}', '[]'::jsonb, '', '${escPg(hero)}', '[]'::jsonb, ${idx + 1}, ${idx < 3 ? "TRUE" : "FALSE"})`,
    `ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title, hero_image = EXCLUDED.hero_image, updated_at = NOW();`
  );

  item.images.forEach((src, gIdx) => {
    totalGalleryCount += 1;
    const gId = detUuid(`gallery:${item.slug}:${src}`);
    const label = String(gIdx + 1).padStart(2, "0");
    pgLines.push(
      `INSERT INTO project_gallery_images (id, project_id, src, caption, sort_order)`,
      `VALUES ('${gId}', '${projId}', '${escPg(src)}', '${escPg(title)} — View ${label}', ${gIdx + 1})`,
      `ON CONFLICT (id) DO NOTHING;`
    );
  });
  pgLines.push("");
});

pgLines.push("-- Services");
services.forEach((s, idx) => {
  const id = detUuid(`service:${s.num}`);
  pgLines.push(
    `INSERT INTO services (id, num, title, tagline, description, deliverables, image, sort_order)`,
    `VALUES ('${id}', '${s.num}', '${escPg(s.title)}', '${escPg(s.tagline)}', '${escPg(s.description)}', '${escPg(JSON.stringify(s.deliverables))}'::jsonb, '${escPg(s.image)}', ${idx + 1})`,
    `ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, description = EXCLUDED.description, updated_at = NOW();`
  );
});

pgLines.push("", "-- Team Members");
team.forEach((t, idx) => {
  const id = detUuid(`team:${t.name}`);
  pgLines.push(
    `INSERT INTO team_members (id, full_name, role, focus, image, sort_order)`,
    `VALUES ('${id}', '${escPg(t.name)}', '${escPg(t.role)}', '${escPg(t.focus)}', '${escPg(t.image)}', ${idx + 1})`,
    `ON CONFLICT (id) DO UPDATE SET role = EXCLUDED.role, image = EXCLUDED.image, updated_at = NOW();`
  );
});

pgLines.push("", "COMMIT;", "");

// ---------------- MySQL Seed ----------------
const myLines = [
  "-- ============================================================================",
  "-- Ruled Lines Studio — MySQL 8+ Seed Data (Generated by db/seed.mjs)",
  "-- Run after db/migrations/mysql/001_init.sql",
  "-- ============================================================================",
  "",
  "START TRANSACTION;",
  "",
];

myLines.push("-- Projects & Gallery Images");
rawManifest.forEach((item, idx) => {
  const projId = detUuid(`project:${item.slug}`);
  const title = TITLE_MAP[item.slug] || item.folderName.trim();
  const category = inferCategory(title);
  const location = inferLocation(title);
  const hero = item.images[0] || "";
  const summary = `360 design project in ${location} — ${title}.`;

  myLines.push(
    `INSERT INTO projects (id, slug, code, title, category, location, year, area, status, summary, architectural_story, materials, hero_image, specs, sort_order, is_featured)`,
    `VALUES ('${projId}', '${escMy(item.slug)}', '', '${escMy(title)}', '${category}', '${escMy(location)}', '2026', 'TBD', 'Published', '${escMy(summary)}', JSON_ARRAY(), '', '${escMy(hero)}', JSON_ARRAY(), ${idx + 1}, ${idx < 3 ? 1 : 0})`,
    `ON DUPLICATE KEY UPDATE title = VALUES(title), hero_image = VALUES(hero_image);`
  );

  item.images.forEach((src, gIdx) => {
    const gId = detUuid(`gallery:${item.slug}:${src}`);
    const label = String(gIdx + 1).padStart(2, "0");
    myLines.push(
      `INSERT IGNORE INTO project_gallery_images (id, project_id, src, caption, sort_order)`,
      `VALUES ('${gId}', '${projId}', '${escMy(src)}', '${escMy(title)} — View ${label}', ${gIdx + 1});`
    );
  });
  myLines.push("");
});

myLines.push("-- Services");
services.forEach((s, idx) => {
  const id = detUuid(`service:${s.num}`);
  myLines.push(
    `INSERT INTO services (id, num, title, tagline, description, deliverables, image, sort_order)`,
    `VALUES ('${id}', '${s.num}', '${escMy(s.title)}', '${escMy(s.tagline)}', '${escMy(s.description)}', '${escMy(JSON.stringify(s.deliverables))}', '${escMy(s.image)}', ${idx + 1})`,
    `ON DUPLICATE KEY UPDATE title = VALUES(title), description = VALUES(description);`
  );
});

myLines.push("", "-- Team Members");
team.forEach((t, idx) => {
  const id = detUuid(`team:${t.name}`);
  myLines.push(
    `INSERT INTO team_members (id, full_name, role, focus, image, sort_order)`,
    `VALUES ('${id}', '${escMy(t.name)}', '${escMy(t.role)}', '${escMy(t.focus)}', '${escMy(t.image)}', ${idx + 1})`,
    `ON DUPLICATE KEY UPDATE role = VALUES(role), image = VALUES(image);`
  );
});

myLines.push("", "COMMIT;", "");

const seedsDir = path.join(cwd, "db", "seeds");
await fs.mkdir(seedsDir, { recursive: true });
await fs.writeFile(path.join(seedsDir, "postgres.sql"), pgLines.join("\n"), "utf8");
await fs.writeFile(path.join(seedsDir, "mysql.sql"), myLines.join("\n"), "utf8");

console.log(
  `Seeded SQL generated: ${rawManifest.length} projects, ${totalGalleryCount} gallery images, ${services.length} services, ${team.length} team members.`
);
console.log("  -> db/seeds/postgres.sql");
console.log("  -> db/seeds/mysql.sql");
