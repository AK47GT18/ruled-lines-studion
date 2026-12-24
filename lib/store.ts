import crypto from "node:crypto";
import { PROJECTS_DATA, type ProjectDetail } from "@/data/projects";
import { INITIAL_CMS_SECTIONS, type CmsSectionItem } from "@/data/cmsSchema";

export interface ContactInquiryRecord {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  budget: string;
  message: string;
  status: "new" | "reviewed" | "replied" | "archived";
  emailSent: boolean;
  ipAddress: string | null;
  createdAt: string;
}

export interface StudioSettings {
  contact: {
    email: string;
    phones: string[];
    whatsapp: string;
    address: string;
  };
  socials: {
    facebook: string;
    instagram: string;
    tiktok: string;
    whatsapp: string;
  };
  map: {
    latitude: number;
    longitude: number;
    zoom: number;
    mapLink: string;
  };
}

interface MemoryStore {
  inquiries: ContactInquiryRecord[];
  projects: ProjectDetail[];
  cmsSections: CmsSectionItem[];
  settings: StudioSettings;
}

const DEFAULT_SETTINGS: StudioSettings = {
  contact: {
    email: "ruledlinesstudio@gmail.com",
    phones: ["+265 991 664 223", "+265 882 011 965"],
    whatsapp: "+265985555854",
    address: "Area 47, Sector 4, Lilongwe, Malawi",
  },
  socials: {
    facebook: "https://www.facebook.com/ruledlinesstudio",
    instagram:
      "https://www.instagram.com/ruledlinesstudio?jplx=M3N6dmNnNHUxMHNn",
    tiktok:
      "https://www.tiktok.com/@yunathearchitect?_r=1&_t=ZS-9CUXXVj8teB",
    whatsapp: "https://wa.me/265985555854",
  },
  map: {
    latitude: -13.9626,
    longitude: 33.7741,
    zoom: 15,
    mapLink: "https://maps.google.com/?q=-13.9626,33.7741",
  },
};

const globalForStore = globalThis as typeof globalThis & {
  __ruledLinesStore?: MemoryStore;
};

function getStore(): MemoryStore {
  if (!globalForStore.__ruledLinesStore) {
    globalForStore.__ruledLinesStore = {
      inquiries: [],
      projects: structuredClone(PROJECTS_DATA),
      cmsSections: structuredClone(INITIAL_CMS_SECTIONS),
      settings: structuredClone(DEFAULT_SETTINGS),
    };
  }
  return globalForStore.__ruledLinesStore;
}

export function listInquiries(): ContactInquiryRecord[] {
  return [...getStore().inquiries].sort((a, b) =>
    b.createdAt.localeCompare(a.createdAt)
  );
}

export function addInquiry(
  data: Omit<ContactInquiryRecord, "id" | "status" | "createdAt">
): ContactInquiryRecord {
  const record: ContactInquiryRecord = {
    id: crypto.randomUUID(),
    ...data,
    status: "new",
    createdAt: new Date().toISOString(),
  };
  getStore().inquiries.unshift(record);
  return record;
}

export function listProjects(): ProjectDetail[] {
  return getStore().projects;
}

export function findProject(slug: string): ProjectDetail | undefined {
  return getStore().projects.find((p) => p.slug === slug);
}

export function upsertProject(project: ProjectDetail): ProjectDetail {
  const store = getStore();
  const idx = store.projects.findIndex((p) => p.slug === project.slug);
  if (idx >= 0) {
    store.projects[idx] = project;
  } else {
    store.projects.unshift(project);
  }
  return project;
}

export function deleteProject(slug: string): boolean {
  const store = getStore();
  const before = store.projects.length;
  store.projects = store.projects.filter((p) => p.slug !== slug);
  return store.projects.length < before;
}

export function getCmsSnapshot() {
  const store = getStore();
  return {
    sections: store.cmsSections,
    settings: store.settings,
  };
}

export function updateCmsSection(
  id: string,
  patch: Partial<Pick<CmsSectionItem, "status" | "fields" | "previewText">>
): CmsSectionItem | null {
  const store = getStore();
  const section = store.cmsSections.find((s) => s.id === id);
  if (!section) return null;
  if (patch.status) section.status = patch.status;
  if (patch.fields) section.fields = patch.fields;
  if (patch.previewText !== undefined) section.previewText = patch.previewText;
  section.updatedAt = new Date().toISOString();
  return section;
}

export function updateStudioSettings(
  patch: Partial<StudioSettings>
): StudioSettings {
  const store = getStore();
  if (patch.contact) {
    store.settings.contact = { ...store.settings.contact, ...patch.contact };
  }
  if (patch.socials) {
    store.settings.socials = { ...store.settings.socials, ...patch.socials };
  }
  if (patch.map) {
    store.settings.map = { ...store.settings.map, ...patch.map };
  }
  return store.settings;
}
