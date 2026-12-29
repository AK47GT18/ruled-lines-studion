"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  Activity,
  AlertTriangle,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Compass,
  Eye,
  EyeOff,
  FolderKanban,
  Globe,
  Grid,
  Home,
  ImagePlus,
  KeyRound,
  Layers,
  List,
  LogOut,
  MapPin,
  MessageSquare,
  PenTool,
  Plus,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Smartphone,
  Trash2,
  Users,
  X,
} from "lucide-react";
import { INITIAL_CMS_SECTIONS, type CmsSectionItem } from "@/data/cmsSchema";
import { PROJECTS_DATA, type ProjectDetail } from "@/data/projects";

type SidebarView =
  | "all"
  | "projects"
  | "team-services"
  | "contacts-map"
  | "Home"
  | "About Us"
  | "Services"
  | "Contact Us"
  | "Footer & Legal"
  | "settings";

interface TeamMemberItem {
  id: string;
  name: string;
  role: string;
  focus: string;
  image: string;
}

interface ServiceItem {
  id: string;
  num: string;
  title: string;
  tagline: string;
  description: string;
  image: string;
}

const ASSET_PICKER = [
  "/images/projects/area-43-5-bedroom-renders/01.webp",
  "/images/projects/area-43-4-bedroom-house-without-swimming-pool/01.webp",
  "/images/projects/commercial-building-in-area-43/01.webp",
  "/images/projects/mr-nyasulu-interior-offices/01.webp",
  "/images/projects/p-and-l-kusani-chitedze-4-bedroom-house/01.webp",
  "/images/projects/bridget-area-43-4-bedroom-house-images/01.webp",
  "/images/projects/felix-3-bedroom-house/01.webp",
  "/images/projects/3-bedroom-flats-in-nyambadwe-blantyre/01.webp",
  "/images/projects/2-bedroom-and-1-bedroom-semi-detached-in-chileka-blantyr/01.webp",
  "/images/projects/mwatatata-primary-school-luwinga-mzuzu/01.webp",
  "/images/projects/balaka-landscape-design/01.webp",
  "/images/projects/illusions-final-images/01.webp",
  "/images/projects/3-bedroom-house-design-nalikule/01.webp",
  "/images/hero-house.jpg",
  "/images/project-01.jpg",
  "/images/build-01-site.jpg",
  "/images/build-02-plan.jpg",
  "/images/build-03-frame.jpg",
  "/images/build-04-3d.jpg",
  "/images/build-05-finished.jpg",
  "/images/studio-desk.jpg",
  "/images/phase-01.jpg",
  "/images/phase-02.svg",
  "/images/phase-03.jpg",
  "/images/phase-04.jpg",
];

const MINI_BARS = [38, 52, 46, 68, 60, 82, 74, 94];

export default function CmsDashboard() {
  const [view, setView] = useState<SidebarView>("all");
  const [layoutMode, setLayoutMode] = useState<"list" | "grid">("list");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const [sections, setSections] = useState<CmsSectionItem[]>(
    INITIAL_CMS_SECTIONS
  );
  const [projects, setProjects] = useState<ProjectDetail[]>(PROJECTS_DATA);

  // Slide-over Drawers
  const [editingSection, setEditingSection] = useState<CmsSectionItem | null>(
    null
  );
  const [sectionStep, setSectionStep] = useState<number>(0);

  const [editingProject, setEditingProject] = useState<ProjectDetail | null>(
    null
  );
  const [projectStep, setProjectStep] = useState<number>(0);

  // Confirmation Modal
  const [confirmModal, setConfirmModal] = useState<{
    title: string;
    message: string;
    confirmLabel: string;
    onConfirm: () => void;
  } | null>(null);

  const [toast, setToast] = useState<string | null>(null);

  // Profile & Security Settings
  const [profileName, setProfileName] = useState("Tamanda Yuna Msiska");
  const [profileEmail, setProfileEmail] = useState("ruledlinesstudio@gmail.com");
  const [profileRole, setProfileRole] = useState("Team Lead");
  const [twoFactor, setTwoFactor] = useState(true);
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [cookieBanner, setCookieBanner] = useState(true);
  const [sessionTimeout, setSessionTimeout] = useState("30 minutes");

  // Inline Reset Password Form State
  const [showResetPassword, setShowResetPassword] = useState(false);
  const [currentPass, setCurrentPass] = useState("");
  const [newPass, setNewPass] = useState("");
  const [confirmPass, setConfirmPass] = useState("");
  const [showPassFields, setShowPassFields] = useState(false);
  const [passError, setPassError] = useState("");
  const [passShakeKey, setPassShakeKey] = useState(0);

  // Team Members & Services CRUD State
  const [teamMembers, setTeamMembers] = useState<TeamMemberItem[]>([
    { id: "t1", name: "Tamanda Yuna Msiska", role: "Team Lead", focus: "360 Design & Architectural Direction", image: "/images/Tamanda_Yuna_Msiska_Team_Lead.jpg" },
    { id: "t2", name: "Justina Botha", role: "Project Manager", focus: "Client Delivery & Scheduling", image: "/images/Justina_Botha_Project_Manager.jpg" },
    { id: "t3", name: "Tayamika Alfazema", role: "Site Engineer", focus: "Site Supervision & Quality Control", image: "/images/Tayamika_Alfazema_Site_Engineer.jpg" },
    { id: "t4", name: "Mercy Simfukwe", role: "Accountant", focus: "Studio Finance & Procurement", image: "/images/Mercy_Simfukwe_Accountant.jpg" },
  ]);
  const [editingMember, setEditingMember] = useState<TeamMemberItem | null>(null);

  const [servicesList, setServicesList] = useState<ServiceItem[]>([
    { id: "s1", num: "01", title: "Architectural Design", tagline: "Residences, Pavilions & Site Strategy", description: "Full architectural authorship from topographic survey to construction administration.", image: "/images/hero-house.jpg" },
    { id: "s2", num: "02", title: "Electronic CAD & 3D BIM", tagline: "Digital Twin & Interactive Floor Plans", description: "Every millimeter coordinated in 3D BIM prior to breaking ground.", image: "/images/build-02-plan.jpg" },
    { id: "s3", num: "03", title: "Spatial & Structural Engineering", tagline: "Long-Span Steel & Post-Tensioned Concrete", description: "In-house engineering for 6m+ column-free cantilevers and seismic detailing.", image: "/images/build-03-frame.jpg" },
    { id: "s4", num: "04", title: "Interior & Landscape Systems", tagline: "Materiality, Lighting & Reflecting Courts", description: "Board-formed concrete, smoked oak millwork, basalt water courts, and 2700K lighting.", image: "/images/build-04-3d.jpg" },
  ]);
  const [editingService, setEditingService] = useState<ServiceItem | null>(null);

  // Dedicated Social Links, Numbers & Map Coordinates State
  const [socialAndMap, setSocialAndMap] = useState({
    primaryPhone: "+265 999 440 210",
    whatsappPhone: "+265 888 440 210",
    studioEmail: "ruledlinesstudio@gmail.com",
    instagram: "https://instagram.com/ruledlines.mw",
    xUrl: "https://x.com/ruledlines_mw",
    linkedin: "https://linkedin.com/company/ruled-lines-studio",
    facebook: "https://facebook.com/ruledlinesmw",
    address: "Area 47, Sector 4, Lilongwe, Malawi",
    latitude: "-13.9626",
    longitude: "33.7741",
    zoom: "14",
    mapLink: "https://maps.google.com/?q=-13.9626,33.7741",
  });

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const filteredSections = useMemo(() => {
    return sections.filter((sec) => {
      const matchesPage =
        view === "all" ||
        view === "projects" ||
        view === "team-services" ||
        view === "contacts-map" ||
        view === "settings" ||
        sec.page === view;
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        sec.sectionName.toLowerCase().includes(q) ||
        sec.page.toLowerCase().includes(q) ||
        sec.previewText.toLowerCase().includes(q) ||
        sec.fields.some((f) => f.value.toLowerCase().includes(q));
      return matchesPage && matchesSearch;
    });
  }, [sections, view, searchQuery]);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return projects;
    return projects.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.code.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q)
    );
  }, [projects, searchQuery]);

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const openSectionDrawer = (sec: CmsSectionItem) => {
    setEditingSection(structuredClone(sec));
    setSectionStep(0);
  };

  const openProjectDrawer = (proj: ProjectDetail) => {
    setEditingProject(structuredClone(proj));
    setProjectStep(0);
  };

  const openNewProject = () => {
    const num = 86 + projects.length;
    openProjectDrawer({
      slug: `new-commission-${num}`,
      code: `PROJECT №${num}`,
      title: `New Lilongwe Residence ${num}`,
      category: "Residential",
      location: "Lilongwe, Malawi",
      year: "2026",
      area: "410 m²",
      budget: "MWK 680,000,000",
      status: "In Design",
      summary: "New architectural commission in schematic design.",
      architecturalStory: ["Concept massing and site datum underway."],
      materials: "Board-formed concrete & mukwa timber",
      heroImage: "/images/hero-house.jpg",
      gallery: [
        { src: "/images/hero-house.jpg", caption: "Concept elevation" },
        { src: "/images/build-04-3d.jpg", caption: "Interior living study" },
      ],
      specs: [
        { label: "TOTAL AREA", value: "410 m²" },
        { label: "FLOORS", value: "2" },
        { label: "STRUCTURE", value: "Concrete & Blackened Steel" },
      ],
    });
  };

  const requestSaveSection = () => {
    if (!editingSection) return;
    setConfirmModal({
      title: `Publish updates to "${editingSection.sectionName}"?`,
      message: `All text, coordinates, short descriptions, and image changes for ${editingSection.page} (${editingSection.route}) will go live.`,
      confirmLabel: "Confirm & Publish",
      onConfirm: () => {
        setSections((prev) =>
          prev.map((s) =>
            s.id === editingSection.id
              ? {
                  ...editingSection,
                  previewText:
                    editingSection.fields[0]?.value ??
                    editingSection.previewText,
                  updatedAt: "Just now",
                }
              : s
          )
        );
        setEditingSection(null);
        setConfirmModal(null);
        showToast(`Published "${editingSection.sectionName}".`);
      },
    });
  };

  const requestSaveProject = () => {
    if (!editingProject) return;
    setConfirmModal({
      title: `Save "${editingProject.title}"?`,
      message: `Confirm updating ${editingProject.code}, its specifications, and ${editingProject.gallery.length} gallery images.`,
      confirmLabel: "Confirm & Save",
      onConfirm: () => {
        setProjects((prev) => {
          const exists = prev.some((p) => p.slug === editingProject.slug);
          return exists
            ? prev.map((p) =>
                p.slug === editingProject.slug ? editingProject : p
              )
            : [editingProject, ...prev];
        });
        setEditingProject(null);
        setConfirmModal(null);
        showToast(`${editingProject.code} saved.`);
      },
    });
  };

  const requestDeleteProject = (proj: ProjectDetail) => {
    setConfirmModal({
      title: `Delete ${proj.code}?`,
      message: `Remove "${proj.title}" from the portfolio? This cannot be undone.`,
      confirmLabel: "Delete Project",
      onConfirm: () => {
        setProjects((prev) => prev.filter((p) => p.slug !== proj.slug));
        setConfirmModal(null);
        showToast(`${proj.code} deleted.`);
      },
    });
  };

  const sectionFieldChunks = useMemo(() => {
    if (!editingSection) return [];
    const chunks = [];
    for (let i = 0; i < editingSection.fields.length; i += 5) {
      chunks.push(editingSection.fields.slice(i, i + 5));
    }
    return chunks;
  }, [editingSection]);

  return (
    <div className="min-h-screen bg-[#F7F7F5] text-[#0A0A0A] flex flex-col lg:flex-row pb-20 lg:pb-0">
      {/* Desktop Pure White Sidebar with Signal Orange (#FF4D00) Highlights */}
      <aside className="hidden lg:flex w-64 shrink-0 bg-white border-r border-black/8 flex-col justify-between p-5">
        <div>
          <div className="flex items-center justify-between pb-5 border-b border-black/8">
            <Link href="/" className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FF4D00] text-white">
                <span className="h-3.5 w-[2px] bg-white" />
                <span className="ml-1 h-3.5 w-[2px] bg-[#0A0A0A]" />
              </span>
              <div>
                <div className="font-display text-sm font-bold tracking-tight text-[#0A0A0A]">
                  Ruled Lines
                </div>
                <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#FF4D00]">
                  Studio CMS
                </div>
              </div>
            </Link>
          </div>

          <div className="mt-5 space-y-5">
            <div>
              <div className="px-3 mb-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#8E8C84]">
                Workspace
              </div>
              <div className="flex flex-col gap-1">
                {[
                  { id: "all" as SidebarView, label: "All Content", icon: Compass },
                  { id: "projects" as SidebarView, label: "Projects & Gallery", icon: FolderKanban },
                  { id: "team-services" as SidebarView, label: "Team & Services", icon: Users },
                  { id: "contacts-map" as SidebarView, label: "Socials, Numbers & Map", icon: MapPin },
                ].map((item) => {
                  const Icon = item.icon;
                  const active = view === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setView(item.id)}
                      className={`flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-xs font-medium transition-colors cursor-pointer ${
                        active
                          ? "bg-[#FF4D00]/10 text-[#FF4D00] font-semibold"
                          : "text-[#52504B] hover:bg-black/[0.03] hover:text-[#0A0A0A]"
                      }`}
                    >
                      <Icon
                        className={`h-4 w-4 ${
                          active ? "text-[#FF4D00]" : "text-[#8E8C84]"
                        }`}
                      />
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="px-3 mb-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#8E8C84]">
                Site Pages
              </div>
              <div className="flex flex-col gap-1">
                {(
                  [
                    { id: "Home", icon: Home },
                    { id: "About Us", icon: Users },
                    { id: "Services", icon: Layers },
                    { id: "Contact Us", icon: MapPin },
                    { id: "Footer & Legal", icon: ShieldCheck },
                  ] as const
                ).map((item) => {
                  const Icon = item.icon;
                  const active = view === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setView(item.id)}
                      className={`flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-xs font-medium transition-colors cursor-pointer ${
                        active
                          ? "bg-[#FF4D00]/10 text-[#FF4D00] font-semibold"
                          : "text-[#52504B] hover:bg-black/[0.03] hover:text-[#0A0A0A]"
                      }`}
                    >
                      <Icon
                        className={`h-4 w-4 ${
                          active ? "text-[#FF4D00]" : "text-[#8E8C84]"
                        }`}
                      />
                      {item.id}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="px-3 mb-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#8E8C84]">
                Account & Security
              </div>
              <button
                type="button"
                onClick={() => setView("settings")}
                className={`w-full flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-xs font-medium transition-colors cursor-pointer ${
                  view === "settings"
                    ? "bg-[#FF4D00]/10 text-[#FF4D00] font-semibold"
                    : "text-[#52504B] hover:bg-black/[0.03] hover:text-[#0A0A0A]"
                }`}
              >
                <SlidersHorizontal
                  className={`h-4 w-4 ${
                    view === "settings" ? "text-[#FF4D00]" : "text-[#8E8C84]"
                  }`}
                />
                Profile & Security
              </button>
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-black/8">
          <Link
            href="/cms/login"
            className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium text-[#52504B] hover:bg-black/[0.03] hover:text-[#FF4D00] transition-colors"
          >
            <LogOut className="h-4 w-4 text-[#8E8C84]" />
            Sign Out
          </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Mobile & Desktop Clean Header */}
        <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-black/8 px-4 sm:px-6 md:px-8 py-3 flex items-center justify-between gap-3">
          {/* Mobile Brand Mark */}
          <Link href="/" className="lg:hidden flex items-center gap-2 shrink-0">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#FF4D00] text-white">
              <span className="h-3 w-[2px] bg-white" />
              <span className="ml-0.5 h-3 w-[2px] bg-[#0A0A0A]" />
            </span>
            <span className="font-display text-sm font-bold">CMS</span>
          </Link>

          <div className="relative flex-1 max-w-sm">
            <Search className="h-4 w-4 text-[#8E8C84] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search sections or projects..."
              className="w-full rounded-xl border border-black/10 bg-[#F7F7F5] pl-9 pr-3 py-2 text-xs text-[#0A0A0A] placeholder:text-[#8E8C84] focus:border-[#FF4D00] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <Link
              href="/"
              target="_blank"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-xl border border-black/10 bg-white px-3.5 py-2 text-xs font-medium text-[#0A0A0A] hover:border-[#FF4D00] hover:text-[#FF4D00] transition-colors"
            >
              <Globe className="h-3.5 w-3.5 text-[#FF4D00]" />
              Live Site
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>

            <button
              type="button"
              onClick={openNewProject}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#FF4D00] px-3 sm:px-4 py-2 text-xs font-semibold text-white hover:bg-[#0A0A0A] transition-colors cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">New Project</span>
            </button>

            <button
              type="button"
              onClick={() => setView("settings")}
              className="flex items-center gap-2.5 pl-1 cursor-pointer"
            >
              <span className="relative h-8 w-8 rounded-full overflow-hidden border-2 border-[#FF4D00]/40">
                <Image
                  src="/images/Tamanda_Yuna_Msiska_Team_Lead.jpg"
                  alt={profileName}
                  fill
                  sizes="32px"
                  className="object-cover object-top"
                />
              </span>
              <div className="hidden md:block text-left">
                <div className="font-display text-xs font-semibold text-[#0A0A0A]">
                  {profileName}
                </div>
                <div className="text-[10px] text-[#8E8C84]">{profileEmail}</div>
              </div>
            </button>
          </div>
        </header>

        {/* Toast */}
        {toast && (
          <div className="mx-4 sm:mx-6 md:mx-8 mt-4 rounded-xl bg-[#0A0A0A] text-white px-4 py-3 flex items-center gap-2.5 text-xs font-medium border-l-4 border-[#FF4D00]">
            <CheckCircle2 className="h-4 w-4 text-[#FF4D00]" />
            {toast}
          </div>
        )}

        {/* Dashboard Body */}
        <div className="p-4 sm:p-6 md:p-8 space-y-6 max-w-[1340px]">
          {view !== "settings" &&
            view !== "team-services" &&
            view !== "contacts-map" && (
            <>
              {/* Upgraded Architectural Bento KPI Row */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5">
                <div className="md:col-span-5 rounded-2xl bg-[#0A0A0A] text-white p-5 sm:p-6 flex flex-col justify-between relative overflow-hidden">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs font-medium text-white/75">
                      <Activity className="h-4 w-4 text-[#FF4D00]" />
                      Total Web Views (30d)
                    </div>
                    <span className="rounded-full bg-[#FF4D00] px-2.5 py-0.5 text-[10px] font-semibold text-white">
                      +18.4%
                    </span>
                  </div>

                  <div className="mt-5 flex items-end justify-between gap-4">
                    <div>
                      <div className="font-display text-3xl sm:text-4xl font-semibold tracking-tight">
                        24,890
                      </div>
                      <div className="text-xs text-white/60 mt-1">
                        9,420 unique visitors · Malawi & Global
                      </div>
                    </div>

                    <div className="flex items-end gap-1.5 h-12 sm:h-14">
                      {MINI_BARS.map((h, i) => (
                        <span
                          key={i}
                          className={`w-2 rounded-sm ${
                            i === MINI_BARS.length - 1
                              ? "bg-[#FF4D00]"
                              : "bg-white/25"
                          }`}
                          style={{ height: `${h}%` }}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                <div className="md:col-span-4 rounded-2xl border border-black/8 bg-white p-5 sm:p-6 flex flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-[#66645E]">
                      Commission Inquiries
                    </span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#FF4D00]/10 text-[#FF4D00]">
                      <MessageSquare className="h-4 w-4" />
                    </span>
                  </div>
                  <div className="mt-4 flex items-baseline justify-between">
                    <span className="font-display text-3xl font-semibold text-[#0A0A0A]">
                      42
                    </span>
                    <span className="text-xs font-semibold text-[#FF4D00]">
                      6 awaiting reply
                    </span>
                  </div>
                  <div className="mt-3 h-1.5 w-full rounded-full bg-black/6 overflow-hidden">
                    <div className="h-full w-[72%] bg-[#FF4D00] rounded-full" />
                  </div>
                </div>

                <div className="md:col-span-3 rounded-2xl border border-black/8 bg-white p-5 sm:p-6 flex flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-[#66645E]">
                      Live Portfolio
                    </span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-black/5 text-[#0A0A0A]">
                      <Building2 className="h-4 w-4" />
                    </span>
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="font-display text-3xl font-semibold text-[#0A0A0A]">
                      {projects.length}
                    </span>
                    <div className="flex -space-x-2">
                      {[
                        "Tamanda_Yuna_Msiska_Team_Lead.jpg",
                        "Justina_Botha_Project_Manager.jpg",
                        "Tayamika_Alfazema_Site_Engineer.jpg",
                      ].map((img) => (
                        <span
                          key={img}
                          className="relative h-7 w-7 rounded-full overflow-hidden border-2 border-white"
                        >
                          <Image
                            src={`/images/${img}`}
                            alt="Architect"
                            fill
                            sizes="28px"
                            className="object-cover object-top"
                          />
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="mt-2 text-xs text-[#66645E]">
                    {sections.length} editable page sections
                  </div>
                </div>
              </div>

              {/* Filter Tabs + View Switcher */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/8 pb-3">
                <div className="flex items-center gap-2 overflow-x-auto max-w-full pb-1 sm:pb-0">
                  {(
                    [
                      "all",
                      "Home",
                      "About Us",
                      "projects",
                      "Services",
                      "Contact Us",
                      "Footer & Legal",
                    ] as SidebarView[]
                  ).map((tab) => {
                    const active = view === tab;
                    return (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => setView(tab)}
                        className={`shrink-0 px-3 py-1.5 text-xs font-medium transition-colors border-b-2 cursor-pointer ${
                          active
                            ? "border-[#FF4D00] text-[#FF4D00] font-semibold"
                            : "border-transparent text-[#66645E] hover:text-[#0A0A0A]"
                        }`}
                      >
                        {tab === "all"
                          ? "All Sections"
                          : tab === "projects"
                            ? "Projects"
                            : tab}
                      </button>
                    );
                  })}
                </div>

                <div className="hidden sm:inline-flex rounded-xl border border-black/10 bg-white p-0.5">
                  <button
                    type="button"
                    onClick={() => setLayoutMode("list")}
                    className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-medium cursor-pointer ${
                      layoutMode === "list"
                        ? "bg-[#FF4D00]/12 text-[#FF4D00]"
                        : "text-[#66645E]"
                    }`}
                  >
                    <List className="h-3.5 w-3.5" />
                    List
                  </button>
                  <button
                    type="button"
                    onClick={() => setLayoutMode("grid")}
                    className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-medium cursor-pointer ${
                      layoutMode === "grid"
                        ? "bg-[#FF4D00]/12 text-[#FF4D00]"
                        : "text-[#66645E]"
                    }`}
                  >
                    <Grid className="h-3.5 w-3.5" />
                    Grid
                  </button>
                </div>
              </div>

              {/* SECTIONS TABLE / GRID */}
              {view !== "projects" && (
                <div className="rounded-2xl border border-black/8 bg-white overflow-hidden">
                  {layoutMode === "list" ? (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="border-b border-black/8 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#8E8C84]">
                            <th className="py-3.5 px-4 sm:px-5 w-10">
                              <input
                                type="checkbox"
                                aria-label="Select all sections"
                                onChange={(e) =>
                                  setSelectedIds(
                                    e.target.checked
                                      ? filteredSections.map((s) => s.id)
                                      : []
                                  )
                                }
                                className="accent-[#FF4D00]"
                              />
                            </th>
                            <th className="py-3.5 px-4">Section & Visual</th>
                            <th className="py-3.5 px-4 hidden md:table-cell">
                              Page / Route
                            </th>
                            <th className="py-3.5 px-4 hidden lg:table-cell">
                              Content Preview
                            </th>
                            <th className="py-3.5 px-4 hidden sm:table-cell">
                              Status
                            </th>
                            <th className="py-3.5 px-4 sm:px-5 text-right">
                              Edit
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-black/6 text-sm">
                          {filteredSections.map((sec) => {
                            const checked = selectedIds.includes(sec.id);
                            return (
                              <tr
                                key={sec.id}
                                className={`transition-colors ${
                                  checked
                                    ? "bg-[#FF4D00]/5"
                                    : "hover:bg-black/[0.015]"
                                }`}
                              >
                                <td className="py-3.5 px-4 sm:px-5">
                                  <input
                                    type="checkbox"
                                    checked={checked}
                                    onChange={() => toggleSelect(sec.id)}
                                    aria-label={`Select ${sec.sectionName}`}
                                    className="accent-[#FF4D00]"
                                  />
                                </td>
                                <td className="py-3.5 px-4">
                                  <div className="flex items-center gap-3">
                                    <span className="relative h-10 w-14 shrink-0 rounded-lg overflow-hidden border border-black/10">
                                      <Image
                                        src={sec.thumbnail}
                                        alt={sec.sectionName}
                                        fill
                                        sizes="56px"
                                        className="object-cover"
                                      />
                                    </span>
                                    <div className="min-w-0">
                                      <div className="font-display text-sm font-semibold text-[#0A0A0A] truncate">
                                        {sec.sectionName}
                                      </div>
                                      <div className="text-[11px] text-[#8E8C84]">
                                        {sec.page} · {sec.fields.length} fields
                                      </div>
                                    </div>
                                  </div>
                                </td>
                                <td className="py-3.5 px-4 hidden md:table-cell">
                                  <span className="rounded-md bg-[#FF4D00]/10 px-2 py-0.5 text-xs font-semibold text-[#FF4D00]">
                                    {sec.page}
                                  </span>
                                  <div className="text-[11px] text-[#8E8C84] mt-0.5">
                                    {sec.route}
                                  </div>
                                </td>
                                <td className="py-3.5 px-4 max-w-xs truncate text-xs text-[#52504B] hidden lg:table-cell">
                                  {sec.previewText}
                                </td>
                                <td className="py-3.5 px-4 hidden sm:table-cell">
                                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#22c55e]/10 px-2.5 py-0.5 text-xs font-medium text-[#15803d]">
                                    {sec.status}
                                  </span>
                                </td>
                                <td className="py-3.5 px-4 sm:px-5 text-right">
                                  <button
                                    type="button"
                                    onClick={() => openSectionDrawer(sec)}
                                    className="inline-flex items-center gap-1.5 rounded-lg border border-black/12 px-3 py-1.5 text-xs font-medium text-[#0A0A0A] hover:border-[#FF4D00] hover:text-[#FF4D00] transition-colors cursor-pointer"
                                  >
                                    <PenTool className="h-3.5 w-3.5" />
                                    Edit
                                  </button>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <div className="p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {filteredSections.map((sec) => (
                        <div
                          key={sec.id}
                          className="rounded-xl border border-black/10 p-4 flex flex-col justify-between gap-3"
                        >
                          <div className="relative h-32 rounded-lg overflow-hidden">
                            <Image
                              src={sec.thumbnail}
                              alt={sec.sectionName}
                              fill
                              sizes="300px"
                              className="object-cover"
                            />
                          </div>
                          <div>
                            <span className="text-[10px] font-semibold uppercase text-[#FF4D00]">
                              {sec.page}
                            </span>
                            <div className="font-display text-sm font-semibold mt-0.5">
                              {sec.sectionName}
                            </div>
                            <p className="text-xs text-[#66645E] line-clamp-2 mt-1">
                              {sec.previewText}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => openSectionDrawer(sec)}
                            className="w-full rounded-lg border border-black/12 py-2 text-xs font-semibold hover:border-[#FF4D00] hover:text-[#FF4D00] cursor-pointer"
                          >
                            Edit Section
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* PROJECTS & GALLERY TABLE */}
              {(view === "all" || view === "projects") && (
                <div className="rounded-2xl border border-black/8 bg-white overflow-hidden">
                  <div className="px-4 sm:px-5 py-4 border-b border-black/8 flex items-center justify-between">
                    <h2 className="font-display text-sm font-semibold">
                      Malawi Projects & Galleries ({filteredProjects.length})
                    </h2>
                    <button
                      type="button"
                      onClick={openNewProject}
                      className="inline-flex items-center gap-1 rounded-lg bg-[#FF4D00]/10 px-3 py-1.5 text-xs font-semibold text-[#FF4D00] hover:bg-[#FF4D00] hover:text-white transition-colors cursor-pointer"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      Add Project
                    </button>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-black/8 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#8E8C84]">
                          <th className="py-3 px-4 sm:px-5">Project</th>
                          <th className="py-3 px-4 hidden md:table-cell">
                            Location
                          </th>
                          <th className="py-3 px-4 hidden sm:table-cell">
                            Area & Budget
                          </th>
                          <th className="py-3 px-4 hidden lg:table-cell">
                            Gallery
                          </th>
                          <th className="py-3 px-4 sm:px-5 text-right">
                            Actions
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-black/6 text-sm">
                        {filteredProjects.map((proj) => (
                          <tr
                            key={proj.slug}
                            className="hover:bg-black/[0.015]"
                          >
                            <td className="py-3.5 px-4 sm:px-5">
                              <div className="flex items-center gap-3">
                                <span className="relative h-10 w-14 shrink-0 rounded-lg overflow-hidden border border-black/10">
                                  <Image
                                    src={proj.heroImage}
                                    alt={proj.title}
                                    fill
                                    sizes="56px"
                                    className="object-cover"
                                  />
                                </span>
                                <div className="min-w-0">
                                  <div className="text-[10px] font-semibold text-[#FF4D00]">
                                    {proj.code}
                                  </div>
                                  <div className="font-display text-sm font-semibold truncate">
                                    {proj.title}
                                  </div>
                                </div>
                              </div>
                            </td>
                            <td className="py-3.5 px-4 text-xs text-[#52504B] hidden md:table-cell">
                              {proj.location}
                            </td>
                            <td className="py-3.5 px-4 text-xs hidden sm:table-cell">
                              <span className="font-semibold text-[#0A0A0A]">
                                {proj.area}
                              </span>
                              <span className="block text-[#8E8C84]">
                                {proj.budget}
                              </span>
                            </td>
                            <td className="py-3.5 px-4 hidden lg:table-cell">
                              <span className="inline-flex items-center gap-1.5 rounded-full bg-black/5 px-2.5 py-0.5 text-xs font-medium text-[#0A0A0A]">
                                <ImagePlus className="h-3 w-3 text-[#FF4D00]" />
                                {proj.gallery.length} photos
                              </span>
                            </td>
                            <td className="py-3.5 px-4 sm:px-5 text-right space-x-1.5 whitespace-nowrap">
                              <button
                                type="button"
                                onClick={() => openProjectDrawer(proj)}
                                className="inline-flex items-center gap-1 rounded-lg border border-black/12 px-3 py-1.5 text-xs font-medium hover:border-[#FF4D00] hover:text-[#FF4D00] cursor-pointer"
                              >
                                <PenTool className="h-3.5 w-3.5" />
                                Edit
                              </button>
                              <button
                                type="button"
                                onClick={() => requestDeleteProject(proj)}
                                aria-label={`Delete ${proj.title}`}
                                className="inline-flex items-center justify-center h-8 w-8 rounded-lg border border-black/12 text-[#66645E] hover:border-[#FF4D00] hover:text-[#FF4D00] cursor-pointer"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </>
          )}

          {/* TEAM MEMBERS & SERVICES CRUD */}
          {view === "team-services" && (
            <div className="space-y-8">
              {/* Team Members Table */}
              <div className="rounded-2xl border border-black/8 bg-white overflow-hidden">
                <div className="px-5 py-4 border-b border-black/8 flex items-center justify-between">
                  <div>
                    <h2 className="font-display text-base font-semibold">
                      Studio Team Members ({teamMembers.length})
                    </h2>
                    <p className="text-xs text-[#66645E]">
                      Appears on About Us → Our Team
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setEditingMember({
                        id: `t-${Date.now()}`,
                        name: "",
                        role: "",
                        focus: "",
                        image: "/images/team-1.jpg",
                      })
                    }
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#FF4D00] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0A0A0A] transition-colors cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add Team Member
                  </button>
                </div>

                <div className="divide-y divide-black/6">
                  {teamMembers.map((member) => (
                    <div
                      key={member.id}
                      className="px-5 py-3.5 flex items-center justify-between gap-4 hover:bg-black/[0.015]"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <span className="relative h-11 w-11 shrink-0 rounded-full overflow-hidden border border-black/10">
                          <Image
                            src={member.image}
                            alt={member.name || "Team member"}
                            fill
                            sizes="44px"
                            className="object-cover object-top"
                          />
                        </span>
                        <div className="min-w-0">
                          <div className="font-display text-sm font-semibold truncate">
                            {member.name}
                          </div>
                          <div className="text-xs text-[#FF4D00] font-medium truncate">
                            {member.role}
                          </div>
                          <div className="text-[11px] text-[#66645E] truncate">
                            {member.focus}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => setEditingMember({ ...member })}
                          className="inline-flex items-center gap-1 rounded-lg border border-black/12 px-3 py-1.5 text-xs font-medium hover:border-[#FF4D00] hover:text-[#FF4D00] cursor-pointer"
                        >
                          <PenTool className="h-3.5 w-3.5" />
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setConfirmModal({
                              title: `Remove ${member.name}?`,
                              message:
                                "This team member will be removed from the About Us page.",
                              confirmLabel: "Remove Member",
                              onConfirm: () => {
                                setTeamMembers((prev) =>
                                  prev.filter((m) => m.id !== member.id)
                                );
                                setConfirmModal(null);
                                showToast(`${member.name} removed.`);
                              },
                            })
                          }
                          aria-label={`Remove ${member.name}`}
                          className="inline-flex items-center justify-center h-8 w-8 rounded-lg border border-black/12 text-[#66645E] hover:border-[#FF4D00] hover:text-[#FF4D00] cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Services List */}
              <div className="rounded-2xl border border-black/8 bg-white overflow-hidden">
                <div className="px-5 py-4 border-b border-black/8 flex items-center justify-between">
                  <div>
                    <h2 className="font-display text-base font-semibold">
                      Practice Services ({servicesList.length})
                    </h2>
                    <p className="text-xs text-[#66645E]">
                      Appears on Services & Home Disciplines
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setEditingService({
                        id: `s-${Date.now()}`,
                        num: String(servicesList.length + 1).padStart(2, "0"),
                        title: "",
                        tagline: "",
                        description: "",
                        image: "/images/hero-house.jpg",
                      })
                    }
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#0A0A0A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#FF4D00] transition-colors cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add Service
                  </button>
                </div>

                <div className="divide-y divide-black/6">
                  {servicesList.map((srv) => (
                    <div
                      key={srv.id}
                      className="px-5 py-4 flex items-center justify-between gap-4 hover:bg-black/[0.015]"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <span className="relative h-12 w-16 shrink-0 rounded-lg overflow-hidden border border-black/10">
                          <Image
                            src={srv.image}
                            alt={srv.title || "Service"}
                            fill
                            sizes="64px"
                            className="object-cover"
                          />
                        </span>
                        <div className="min-w-0">
                          <div className="text-[10px] font-semibold uppercase text-[#FF4D00]">
                            {srv.num} · {srv.tagline}
                          </div>
                          <div className="font-display text-sm font-semibold truncate">
                            {srv.title}
                          </div>
                          <div className="text-xs text-[#66645E] truncate">
                            {srv.description}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => setEditingService({ ...srv })}
                          className="inline-flex items-center gap-1 rounded-lg border border-black/12 px-3 py-1.5 text-xs font-medium hover:border-[#FF4D00] hover:text-[#FF4D00] cursor-pointer"
                        >
                          <PenTool className="h-3.5 w-3.5" />
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setConfirmModal({
                              title: `Delete "${srv.title}"?`,
                              message:
                                "Remove this service from the Services page?",
                              confirmLabel: "Delete Service",
                              onConfirm: () => {
                                setServicesList((prev) =>
                                  prev.filter((s) => s.id !== srv.id)
                                );
                                setConfirmModal(null);
                                showToast(`${srv.title} deleted.`);
                              },
                            })
                          }
                          aria-label={`Delete ${srv.title}`}
                          className="inline-flex items-center justify-center h-8 w-8 rounded-lg border border-black/12 text-[#66645E] hover:border-[#FF4D00] hover:text-[#FF4D00] cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* DEDICATED SECTION: SOCIAL LINKS, PHONE NUMBERS & MAP COORDINATES */}
          {view === "contacts-map" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left: Phone Numbers & Social Links */}
              <div className="lg:col-span-6 rounded-2xl border border-black/8 bg-white p-6 sm:p-8 space-y-6">
                <h2 className="font-display text-lg font-semibold">
                  Phone Numbers & Social Links
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-[0.12em] mb-2">
                      PRIMARY PHONE (MALAWI)
                    </label>
                    <input
                      type="text"
                      value={socialAndMap.primaryPhone}
                      onChange={(e) =>
                        setSocialAndMap({
                          ...socialAndMap,
                          primaryPhone: e.target.value,
                        })
                      }
                      className="w-full border-b-2 border-[#0A0A0A] py-2 text-sm font-medium focus:border-[#FF4D00] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-[0.12em] mb-2">
                      WHATSAPP / DIRECT LINE
                    </label>
                    <input
                      type="text"
                      value={socialAndMap.whatsappPhone}
                      onChange={(e) =>
                        setSocialAndMap({
                          ...socialAndMap,
                          whatsappPhone: e.target.value,
                        })
                      }
                      className="w-full border-b-2 border-[#0A0A0A] py-2 text-sm font-medium focus:border-[#FF4D00] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-[0.12em] mb-2">
                    STUDIO EMAIL
                  </label>
                  <input
                    type="email"
                    value={socialAndMap.studioEmail}
                    onChange={(e) =>
                      setSocialAndMap({
                        ...socialAndMap,
                        studioEmail: e.target.value,
                      })
                    }
                    className="w-full border-b-2 border-[#0A0A0A] py-2 text-sm font-medium focus:border-[#FF4D00] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-[0.12em] mb-2">
                      INSTAGRAM URL
                    </label>
                    <input
                      type="url"
                      value={socialAndMap.instagram}
                      onChange={(e) =>
                        setSocialAndMap({
                          ...socialAndMap,
                          instagram: e.target.value,
                        })
                      }
                      className="w-full border-b-2 border-[#0A0A0A] py-2 text-xs font-medium focus:border-[#FF4D00] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-[0.12em] mb-2">
                      X (TWITTER) URL
                    </label>
                    <input
                      type="url"
                      value={socialAndMap.xUrl}
                      onChange={(e) =>
                        setSocialAndMap({
                          ...socialAndMap,
                          xUrl: e.target.value,
                        })
                      }
                      className="w-full border-b-2 border-[#0A0A0A] py-2 text-xs font-medium focus:border-[#FF4D00] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-[0.12em] mb-2">
                      LINKEDIN URL
                    </label>
                    <input
                      type="url"
                      value={socialAndMap.linkedin}
                      onChange={(e) =>
                        setSocialAndMap({
                          ...socialAndMap,
                          linkedin: e.target.value,
                        })
                      }
                      className="w-full border-b-2 border-[#0A0A0A] py-2 text-xs font-medium focus:border-[#FF4D00] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-[0.12em] mb-2">
                      FACEBOOK URL
                    </label>
                    <input
                      type="url"
                      value={socialAndMap.facebook}
                      onChange={(e) =>
                        setSocialAndMap({
                          ...socialAndMap,
                          facebook: e.target.value,
                        })
                      }
                      className="w-full border-b-2 border-[#0A0A0A] py-2 text-xs font-medium focus:border-[#FF4D00] focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Right: Map Coordinates & Google Maps Link */}
              <div className="lg:col-span-6 rounded-2xl border border-black/8 bg-white p-6 sm:p-8 space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-lg font-semibold">
                    Map Coordinates & Link
                  </h2>
                  <a
                    href={socialAndMap.mapLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#FF4D00] hover:underline"
                  >
                    Open Google Map <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-[0.12em] mb-2">
                    PHYSICAL ADDRESS
                  </label>
                  <input
                    type="text"
                    value={socialAndMap.address}
                    onChange={(e) =>
                      setSocialAndMap({
                        ...socialAndMap,
                        address: e.target.value,
                      })
                    }
                    className="w-full border-b-2 border-[#0A0A0A] py-2 text-sm font-medium focus:border-[#FF4D00] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-[0.12em] mb-2">
                      LATITUDE
                    </label>
                    <input
                      type="text"
                      value={socialAndMap.latitude}
                      onChange={(e) =>
                        setSocialAndMap({
                          ...socialAndMap,
                          latitude: e.target.value,
                        })
                      }
                      className="w-full border-b-2 border-[#0A0A0A] py-2 text-sm font-medium focus:border-[#FF4D00] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-[0.12em] mb-2">
                      LONGITUDE
                    </label>
                    <input
                      type="text"
                      value={socialAndMap.longitude}
                      onChange={(e) =>
                        setSocialAndMap({
                          ...socialAndMap,
                          longitude: e.target.value,
                        })
                      }
                      className="w-full border-b-2 border-[#0A0A0A] py-2 text-sm font-medium focus:border-[#FF4D00] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-[0.12em] mb-2">
                      ZOOM
                    </label>
                    <input
                      type="text"
                      value={socialAndMap.zoom}
                      onChange={(e) =>
                        setSocialAndMap({
                          ...socialAndMap,
                          zoom: e.target.value,
                        })
                      }
                      className="w-full border-b-2 border-[#0A0A0A] py-2 text-sm font-medium focus:border-[#FF4D00] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-[0.12em] mb-2">
                    GOOGLE MAPS DIRECT LINK
                  </label>
                  <input
                    type="url"
                    value={socialAndMap.mapLink}
                    onChange={(e) =>
                      setSocialAndMap({
                        ...socialAndMap,
                        mapLink: e.target.value,
                      })
                    }
                    className="w-full border-b-2 border-[#0A0A0A] py-2 text-xs font-medium focus:border-[#FF4D00] focus:outline-none"
                  />
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setConfirmModal({
                      title: "Publish Social Links, Numbers & Map?",
                      message:
                        "Confirm updating studio phone numbers, social links, and Lilongwe Google Map coordinates.",
                      confirmLabel: "Save & Publish",
                      onConfirm: () => {
                        setConfirmModal(null);
                        showToast("Social links, numbers & map updated.");
                      },
                    })
                  }
                  className="rounded-full bg-[#FF4D00] px-6 py-3 text-xs font-semibold text-white hover:bg-[#0A0A0A] transition-colors cursor-pointer"
                >
                  Save Contacts & Map
                </button>
              </div>
            </div>
          )}

          {/* PROFILE & COMPLETE SECURITY SETTINGS */}
          {view === "settings" && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left: Architect Profile */}
              <div className="lg:col-span-6 rounded-2xl border border-black/8 bg-white p-6 sm:p-8 space-y-6">
                <h2 className="font-display text-lg font-semibold">
                  Architect Profile
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-[0.12em] mb-2">
                      FULL NAME
                    </label>
                    <input
                      type="text"
                      value={profileName}
                      onChange={(e) => setProfileName(e.target.value)}
                      className="w-full border-b-2 border-[#0A0A0A] py-2 text-sm font-medium focus:border-[#FF4D00] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-[0.12em] mb-2">
                      ROLE
                    </label>
                    <input
                      type="text"
                      value={profileRole}
                      onChange={(e) => setProfileRole(e.target.value)}
                      className="w-full border-b-2 border-[#0A0A0A] py-2 text-sm font-medium focus:border-[#FF4D00] focus:outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-[0.12em] mb-2">
                    EMAIL
                  </label>
                  <input
                    type="email"
                    value={profileEmail}
                    onChange={(e) => setProfileEmail(e.target.value)}
                    className="w-full border-b-2 border-[#0A0A0A] py-2 text-sm font-medium focus:border-[#FF4D00] focus:outline-none"
                  />
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      setConfirmModal({
                        title: "Save Profile Settings?",
                        message: "Confirm updating your studio profile.",
                        confirmLabel: "Save Profile",
                        onConfirm: () => {
                          setConfirmModal(null);
                          showToast("Profile updated.");
                        },
                      })
                    }
                    className="rounded-full bg-[#FF4D00] px-6 py-3 text-xs font-semibold text-white hover:bg-[#0A0A0A] transition-colors cursor-pointer"
                  >
                    Save Profile
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowResetPassword((prev) => !prev);
                      setPassError("");
                    }}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-5 py-3 text-xs font-semibold transition-colors cursor-pointer ${
                      showResetPassword
                        ? "border-[#FF4D00] bg-[#FF4D00]/10 text-[#FF4D00]"
                        : "border-black/15 text-[#0A0A0A] hover:border-[#FF4D00] hover:text-[#FF4D00]"
                    }`}
                  >
                    <KeyRound className="h-3.5 w-3.5" />
                    {showResetPassword ? "Close Password Form" : "Reset Password"}
                  </button>
                </div>

                {/* Inline Reset Password Form (Appears when clicked) */}
                {showResetPassword && (
                  <form
                    key={passShakeKey}
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!currentPass) {
                        setPassError("Please enter your current password.");
                        setPassShakeKey((k) => k + 1);
                        return;
                      }
                      if (newPass.length < 8) {
                        setPassError("New password must be at least 8 characters.");
                        setPassShakeKey((k) => k + 1);
                        return;
                      }
                      if (newPass !== confirmPass) {
                        setPassError("New passwords do not match.");
                        setPassShakeKey((k) => k + 1);
                        return;
                      }
                      setPassError("");
                      setConfirmModal({
                        title: "Update CMS Password?",
                        message:
                          "Confirm updating your Ruled Lines CMS password. Other active sessions will remain signed in unless revoked.",
                        confirmLabel: "Update Password",
                        onConfirm: () => {
                          setConfirmModal(null);
                          setShowResetPassword(false);
                          setCurrentPass("");
                          setNewPass("");
                          setConfirmPass("");
                          showToast("Password updated successfully.");
                        },
                      });
                    }}
                    noValidate
                    className={`mt-6 pt-6 border-t border-black/10 space-y-4 animate-reveal ${
                      passError ? "animate-shake" : ""
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#FF4D00]">
                        Change Password
                      </span>
                      <button
                        type="button"
                        onClick={() => setShowPassFields((v) => !v)}
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#66645E] hover:text-[#0A0A0A] cursor-pointer"
                      >
                        {showPassFields ? (
                          <>
                            <EyeOff className="h-3.5 w-3.5" /> Hide
                          </>
                        ) : (
                          <>
                            <Eye className="h-3.5 w-3.5" /> Show
                          </>
                        )}
                      </button>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-[0.12em] mb-1.5">
                        CURRENT PASSWORD *
                      </label>
                      <input
                        type={showPassFields ? "text" : "password"}
                        value={currentPass}
                        onChange={(e) => {
                          setCurrentPass(e.target.value);
                          if (passError) setPassError("");
                        }}
                        placeholder="Enter current password"
                        className="w-full border-b-2 border-[#0A0A0A] py-2 text-sm font-medium focus:border-[#FF4D00] focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-[0.12em] mb-1.5">
                          NEW PASSWORD *
                        </label>
                        <input
                          type={showPassFields ? "text" : "password"}
                          value={newPass}
                          onChange={(e) => {
                            setNewPass(e.target.value);
                            if (passError) setPassError("");
                          }}
                          placeholder="Min 8 characters"
                          className="w-full border-b-2 border-[#0A0A0A] py-2 text-sm font-medium focus:border-[#FF4D00] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-[0.12em] mb-1.5">
                          CONFIRM PASSWORD *
                        </label>
                        <input
                          type={showPassFields ? "text" : "password"}
                          value={confirmPass}
                          onChange={(e) => {
                            setConfirmPass(e.target.value);
                            if (passError) setPassError("");
                          }}
                          placeholder="Repeat new password"
                          className="w-full border-b-2 border-[#0A0A0A] py-2 text-sm font-medium focus:border-[#FF4D00] focus:outline-none"
                        />
                      </div>
                    </div>

                    {passError && (
                      <p className="text-xs font-medium text-[#FF4D00]">
                        {passError}
                      </p>
                    )}

                    <div className="flex items-center gap-3 pt-1">
                      <button
                        type="submit"
                        className="rounded-full bg-[#0A0A0A] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#FF4D00] transition-colors cursor-pointer"
                      >
                        Update Password
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setShowResetPassword(false);
                          setPassError("");
                        }}
                        className="text-xs font-medium text-[#66645E] hover:text-[#0A0A0A] cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                )}
              </div>

              {/* Right: Complete Security & Session Controls */}
              <div className="lg:col-span-6 rounded-2xl border border-black/8 bg-white p-6 sm:p-8 space-y-5">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-lg font-semibold">
                    Security & Access Controls
                  </h2>
                  <span className="rounded-full bg-[#22c55e]/10 px-2.5 py-0.5 text-xs font-semibold text-[#15803d]">
                    Protected
                  </span>
                </div>

                <div className="divide-y divide-black/8">
                  <div className="flex items-center justify-between py-3.5">
                    <div>
                      <div className="font-display text-sm font-semibold">
                        6-Digit 2FA Authentication
                      </div>
                      <div className="text-xs text-[#66645E]">
                        Require 6-digit code on every login
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setTwoFactor((v) => !v)}
                      className={`h-6 w-11 rounded-full p-0.5 transition-colors cursor-pointer ${
                        twoFactor ? "bg-[#FF4D00]" : "bg-black/20"
                      }`}
                      aria-label="Toggle 2FA"
                    >
                      <span
                        className={`block h-5 w-5 rounded-full bg-white transition-transform ${
                          twoFactor ? "translate-x-5" : "translate-x-0"
                        }`}
                      />
                    </button>
                  </div>

                  <div className="flex items-center justify-between py-3.5">
                    <div>
                      <div className="font-display text-sm font-semibold">
                        Login Email Alerts
                      </div>
                      <div className="text-xs text-[#66645E]">
                        Notify {profileEmail} on new device sign-in
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setEmailAlerts((v) => !v)}
                      className={`h-6 w-11 rounded-full p-0.5 transition-colors cursor-pointer ${
                        emailAlerts ? "bg-[#FF4D00]" : "bg-black/20"
                      }`}
                      aria-label="Toggle login email alerts"
                    >
                      <span
                        className={`block h-5 w-5 rounded-full bg-white transition-transform ${
                          emailAlerts ? "translate-x-5" : "translate-x-0"
                        }`}
                      />
                    </button>
                  </div>

                  <div className="flex items-center justify-between py-3.5">
                    <div>
                      <div className="font-display text-sm font-semibold">
                        Public Cookie Banner
                      </div>
                      <div className="text-xs text-[#66645E]">
                        Display privacy consent popup on site load
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setCookieBanner((v) => !v)}
                      className={`h-6 w-11 rounded-full p-0.5 transition-colors cursor-pointer ${
                        cookieBanner ? "bg-[#FF4D00]" : "bg-black/20"
                      }`}
                      aria-label="Toggle cookie banner"
                    >
                      <span
                        className={`block h-5 w-5 rounded-full bg-white transition-transform ${
                          cookieBanner ? "translate-x-5" : "translate-x-0"
                        }`}
                      />
                    </button>
                  </div>

                  <div className="flex items-center justify-between py-3.5">
                    <div>
                      <div className="font-display text-sm font-semibold">
                        Session Timeout
                      </div>
                      <div className="text-xs text-[#66645E]">
                        Auto-lock idle CMS sessions
                      </div>
                    </div>
                    <select
                      value={sessionTimeout}
                      onChange={(e) => setSessionTimeout(e.target.value)}
                      className="rounded-lg border border-black/15 px-3 py-1.5 text-xs font-medium bg-white focus:border-[#FF4D00] focus:outline-none"
                    >
                      <option value="15 minutes">15 minutes</option>
                      <option value="30 minutes">30 minutes</option>
                      <option value="1 hour">1 hour</option>
                    </select>
                  </div>
                </div>

                {/* Active Sessions */}
                <div className="pt-3 border-t border-black/8 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5 text-xs text-[#52504B]">
                    <Smartphone className="h-4 w-4 text-[#FF4D00]" />
                    <span>Lilongwe Studio · Chrome on Windows (Active)</span>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setConfirmModal({
                        title: "Revoke All Other Sessions?",
                        message:
                          "All other logged-in devices will be signed out immediately.",
                        confirmLabel: "Revoke Sessions",
                        onConfirm: () => {
                          setConfirmModal(null);
                          showToast("Other sessions revoked.");
                        },
                      })
                    }
                    className="text-xs font-semibold text-[#FF4D00] hover:underline cursor-pointer"
                  >
                    Revoke Others
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* MOBILE BOTTOM NAVIGATION BAR (Thumb-Friendly) */}
      <nav
        aria-label="Mobile CMS navigation"
        className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-lg border-t border-black/10 px-2 py-1.5 grid grid-cols-5 gap-1"
      >
        {[
          { id: "all" as SidebarView, label: "Content", icon: Compass },
          { id: "projects" as SidebarView, label: "Projects", icon: FolderKanban },
          { id: "team-services" as SidebarView, label: "Team", icon: Users },
          { id: "contacts-map" as SidebarView, label: "Map", icon: MapPin },
          { id: "settings" as SidebarView, label: "Security", icon: ShieldCheck },
        ].map((item) => {
          const Icon = item.icon;
          const active = view === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setView(item.id)}
              className={`flex flex-col items-center justify-center gap-1 rounded-xl py-1.5 text-[10px] font-medium transition-colors ${
                active ? "text-[#FF4D00] font-semibold" : "text-[#66645E]"
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* SLIDE-OVER STEPPED DRAWER: EDIT ANY SECTION */}
      {editingSection && (
        <div
          className="fixed inset-0 z-40 bg-black/45 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label={`Edit ${editingSection.sectionName}`}
        >
          <div className="w-full max-w-xl bg-white h-full max-h-screen shadow-2xl flex flex-col overflow-hidden">
            <div className="shrink-0 px-5 sm:px-8 pt-5 sm:pt-7 pb-4 border-b border-black/10">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-[0.14em] text-[#FF4D00]">
                    {editingSection.page} · {editingSection.route}
                  </div>
                  <h2 className="font-display text-xl font-semibold mt-0.5">
                    {editingSection.sectionName}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setEditingSection(null)}
                  aria-label="Close drawer"
                  className="h-9 w-9 rounded-full border border-black/15 flex items-center justify-center hover:border-[#FF4D00]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {sectionFieldChunks.length > 1 && (
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  {sectionFieldChunks.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setSectionStep(idx)}
                      className={`rounded-full px-3.5 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                        sectionStep === idx
                          ? "bg-[#FF4D00] text-white"
                          : "bg-black/5 text-[#66645E] hover:text-[#0A0A0A]"
                      }`}
                    >
                      Part 0{idx + 1}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="flex-1 min-h-0 overflow-y-auto px-5 sm:px-8 py-6">
              <div className="space-y-6">
                {(sectionFieldChunks[sectionStep] ?? editingSection.fields).map(
                  (field) => {
                    const realIdx = editingSection.fields.findIndex(
                      (f) => f.key === field.key
                    );
                    return (
                      <div key={field.key}>
                        <label className="block text-[11px] font-bold uppercase tracking-[0.12em] text-[#0A0A0A] mb-2">
                          {field.label}
                        </label>

                        {field.type === "textarea" ? (
                          <textarea
                            rows={3}
                            value={field.value}
                            onChange={(e) => {
                              const val = e.target.value;
                              setEditingSection((prev) =>
                                prev
                                  ? {
                                      ...prev,
                                      fields: prev.fields.map((f, i) =>
                                        i === realIdx
                                          ? { ...f, value: val }
                                          : f
                                      ),
                                    }
                                  : null
                              );
                            }}
                            className="w-full border-b-2 border-[#0A0A0A] py-2 text-sm font-medium focus:border-[#FF4D00] focus:outline-none resize-none"
                          />
                        ) : field.type === "image" ? (
                          <div className="flex items-center gap-3">
                            <div className="relative h-14 w-20 shrink-0 rounded-lg overflow-hidden border border-black/15">
                              <Image
                                src={field.value}
                                alt={field.label}
                                fill
                                sizes="80px"
                                className="object-cover"
                              />
                            </div>
                            <select
                              value={field.value}
                              onChange={(e) => {
                                const val = e.target.value;
                                setEditingSection((prev) =>
                                  prev
                                    ? {
                                        ...prev,
                                        fields: prev.fields.map((f, i) =>
                                          i === realIdx
                                            ? { ...f, value: val }
                                            : f
                                        ),
                                      }
                                    : null
                                );
                              }}
                              className="flex-1 border-b-2 border-[#0A0A0A] py-2 text-xs font-medium bg-transparent focus:border-[#FF4D00] focus:outline-none"
                            >
                              {ASSET_PICKER.map((asset) => (
                                <option key={asset} value={asset}>
                                  {asset}
                                </option>
                              ))}
                            </select>
                          </div>
                        ) : (
                          <input
                            type="text"
                            value={field.value}
                            onChange={(e) => {
                              const val = e.target.value;
                              setEditingSection((prev) =>
                                prev
                                  ? {
                                      ...prev,
                                      fields: prev.fields.map((f, i) =>
                                        i === realIdx
                                          ? { ...f, value: val }
                                          : f
                                      ),
                                    }
                                  : null
                              );
                            }}
                            className="w-full border-b-2 border-[#0A0A0A] py-2 text-sm font-medium focus:border-[#FF4D00] focus:outline-none"
                          />
                        )}
                      </div>
                    );
                  }
                )}
              </div>
            </div>

            <div className="shrink-0 px-5 sm:px-8 py-4 border-t border-black/10 bg-white flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                {sectionStep > 0 && (
                  <button
                    type="button"
                    onClick={() => setSectionStep((s) => s - 1)}
                    className="inline-flex items-center gap-1 rounded-full border border-black/15 px-4 py-2 text-xs font-medium cursor-pointer"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                    Prev
                  </button>
                )}
                {sectionStep < sectionFieldChunks.length - 1 && (
                  <button
                    type="button"
                    onClick={() => setSectionStep((s) => s + 1)}
                    className="inline-flex items-center gap-1 rounded-full border border-black/15 px-4 py-2 text-xs font-medium cursor-pointer"
                  >
                    Next
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setEditingSection(null)}
                  className="rounded-full border border-black/15 px-5 py-2.5 text-xs font-medium hover:border-[#0A0A0A] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={requestSaveSection}
                  className="rounded-full bg-[#FF4D00] px-6 py-2.5 text-xs font-semibold text-white hover:bg-[#0A0A0A] transition-colors cursor-pointer"
                >
                  Publish
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MULTI-STEP DRAWER: EDIT / CREATE PROJECT (OVERVIEW, STORY/SPECS & GALLERY) */}
      {editingProject && (
        <div
          className="fixed inset-0 z-40 bg-black/45 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label={`Edit ${editingProject.title}`}
        >
          <div className="w-full max-w-xl bg-white h-full max-h-screen shadow-2xl flex flex-col overflow-hidden">
            <div className="shrink-0 px-5 sm:px-8 pt-5 sm:pt-7 pb-4 border-b border-black/10">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-[0.14em] text-[#FF4D00]">
                    {editingProject.code}
                  </div>
                  <h2 className="font-display text-xl font-semibold mt-0.5">
                    {editingProject.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setEditingProject(null)}
                  aria-label="Close drawer"
                  className="h-9 w-9 rounded-full border border-black/15 flex items-center justify-center hover:border-[#FF4D00]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-2 rounded-xl bg-[#F7F7F5] p-1">
                {["01 · Overview", "02 · Story & Specs", "03 · Gallery"].map(
                  (label, idx) => (
                    <button
                      key={label}
                      type="button"
                      onClick={() => setProjectStep(idx)}
                      className={`rounded-lg py-2 text-xs font-semibold transition-colors cursor-pointer ${
                        projectStep === idx
                          ? "bg-white text-[#FF4D00] shadow-sm"
                          : "text-[#66645E] hover:text-[#0A0A0A]"
                      }`}
                    >
                      {label}
                    </button>
                  )
                )}
              </div>
            </div>

            <div className="flex-1 min-h-0 overflow-y-auto px-5 sm:px-8 py-6">

              {projectStep === 0 && (
                <div className="mt-6 space-y-5">
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-[0.12em] mb-2">
                      HERO IMAGE
                    </label>
                    <div className="flex items-center gap-3">
                      <div className="relative h-14 w-20 shrink-0 rounded-lg overflow-hidden border border-black/15">
                        <Image
                          src={editingProject.heroImage}
                          alt={editingProject.title}
                          fill
                          sizes="80px"
                          className="object-cover"
                        />
                      </div>
                      <select
                        value={editingProject.heroImage}
                        onChange={(e) =>
                          setEditingProject({
                            ...editingProject,
                            heroImage: e.target.value,
                          })
                        }
                        className="flex-1 border-b-2 border-[#0A0A0A] py-2 text-xs font-medium bg-transparent focus:border-[#FF4D00] focus:outline-none"
                      >
                        {ASSET_PICKER.map((asset) => (
                          <option key={asset} value={asset}>
                            {asset}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-[0.12em] mb-2">
                        PROJECT CODE
                      </label>
                      <input
                        type="text"
                        value={editingProject.code}
                        onChange={(e) =>
                          setEditingProject({
                            ...editingProject,
                            code: e.target.value,
                          })
                        }
                        className="w-full border-b-2 border-[#0A0A0A] py-2 text-sm font-medium focus:border-[#FF4D00] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-[0.12em] mb-2">
                        CATEGORY
                      </label>
                      <select
                        value={editingProject.category}
                        onChange={(e) =>
                          setEditingProject({
                            ...editingProject,
                            category: e.target.value as ProjectDetail["category"],
                          })
                        }
                        className="w-full border-b-2 border-[#0A0A0A] py-2 text-sm font-medium bg-transparent focus:border-[#FF4D00] focus:outline-none"
                      >
                        <option value="Residential">Residential</option>
                        <option value="Pavilion">Pavilion</option>
                        <option value="Interior">Interior</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-[0.12em] mb-2">
                      PROJECT TITLE
                    </label>
                    <input
                      type="text"
                      value={editingProject.title}
                      onChange={(e) =>
                        setEditingProject({
                          ...editingProject,
                          title: e.target.value,
                        })
                      }
                      className="w-full border-b-2 border-[#0A0A0A] py-2 text-sm font-medium focus:border-[#FF4D00] focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-[0.12em] mb-2">
                        LOCATION
                      </label>
                      <input
                        type="text"
                        value={editingProject.location}
                        onChange={(e) =>
                          setEditingProject({
                            ...editingProject,
                            location: e.target.value,
                          })
                        }
                        className="w-full border-b-2 border-[#0A0A0A] py-2 text-sm font-medium focus:border-[#FF4D00] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-[0.12em] mb-2">
                        AREA & BUDGET
                      </label>
                      <input
                        type="text"
                        value={`${editingProject.area} · ${editingProject.budget}`}
                        onChange={(e) => {
                          const [areaPart, budgetPart] =
                            e.target.value.split("·");
                          setEditingProject({
                            ...editingProject,
                            area: (areaPart ?? "").trim(),
                            budget: (budgetPart ?? editingProject.budget).trim(),
                          });
                        }}
                        className="w-full border-b-2 border-[#0A0A0A] py-2 text-sm font-medium focus:border-[#FF4D00] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-[0.12em] mb-2">
                      SHORT DESCRIPTION / SUMMARY
                    </label>
                    <textarea
                      rows={3}
                      value={editingProject.summary}
                      onChange={(e) =>
                        setEditingProject({
                          ...editingProject,
                          summary: e.target.value,
                        })
                      }
                      className="w-full border-b-2 border-[#0A0A0A] py-2 text-sm font-medium focus:border-[#FF4D00] focus:outline-none resize-none"
                    />
                  </div>
                </div>
              )}

              {projectStep === 1 && (
                <div className="mt-6 space-y-5">
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-[0.12em] mb-2">
                      PRIMARY MATERIALITY
                    </label>
                    <input
                      type="text"
                      value={editingProject.materials}
                      onChange={(e) =>
                        setEditingProject({
                          ...editingProject,
                          materials: e.target.value,
                        })
                      }
                      className="w-full border-b-2 border-[#0A0A0A] py-2 text-sm font-medium focus:border-[#FF4D00] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-[0.12em] mb-2">
                      ARCHITECTURAL NARRATIVE
                    </label>
                    <textarea
                      rows={4}
                      value={editingProject.architecturalStory.join("\n\n")}
                      onChange={(e) =>
                        setEditingProject({
                          ...editingProject,
                          architecturalStory: e.target.value.split("\n\n"),
                        })
                      }
                      className="w-full border-b-2 border-[#0A0A0A] py-2 text-sm font-medium focus:border-[#FF4D00] focus:outline-none resize-none"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label className="text-[11px] font-bold uppercase tracking-[0.12em]">
                        SPECIFICATIONS ({editingProject.specs.length})
                      </label>
                      <button
                        type="button"
                        onClick={() =>
                          setEditingProject({
                            ...editingProject,
                            specs: [
                              ...editingProject.specs,
                              { label: "NEW SPEC", value: "Value" },
                            ],
                          })
                        }
                        className="text-xs font-semibold text-[#FF4D00] cursor-pointer"
                      >
                        + Add Spec
                      </button>
                    </div>
                    <div className="space-y-2">
                      {editingProject.specs.map((sp, idx) => (
                        <div key={idx} className="grid grid-cols-2 gap-3">
                          <input
                            type="text"
                            value={sp.label}
                            onChange={(e) =>
                              setEditingProject({
                                ...editingProject,
                                specs: editingProject.specs.map((item, i) =>
                                  i === idx
                                    ? { ...item, label: e.target.value }
                                    : item
                                ),
                              })
                            }
                            className="border-b border-black/20 py-1.5 text-xs font-semibold uppercase focus:border-[#FF4D00] focus:outline-none"
                          />
                          <input
                            type="text"
                            value={sp.value}
                            onChange={(e) =>
                              setEditingProject({
                                ...editingProject,
                                specs: editingProject.specs.map((item, i) =>
                                  i === idx
                                    ? { ...item, value: e.target.value }
                                    : item
                                ),
                              })
                            }
                            className="border-b border-black/20 py-1.5 text-xs font-medium focus:border-[#FF4D00] focus:outline-none"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {projectStep === 2 && (
                <div className="mt-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold uppercase tracking-[0.12em]">
                      GALLERY IMAGES ({editingProject.gallery.length})
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setEditingProject({
                          ...editingProject,
                          gallery: [
                            ...editingProject.gallery,
                            {
                              src: "/images/hero-house.jpg",
                              caption: "New architectural view",
                            },
                          ],
                        })
                      }
                      className="inline-flex items-center gap-1 rounded-full bg-[#FF4D00]/10 px-3 py-1 text-xs font-semibold text-[#FF4D00] cursor-pointer"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      Add Image
                    </button>
                  </div>

                  <div className="space-y-4">
                    {editingProject.gallery.map((item, idx) => (
                      <div
                        key={idx}
                        className="rounded-xl border border-black/10 p-3.5 space-y-2.5"
                      >
                        <div className="flex items-center gap-3">
                          <div className="relative h-14 w-20 shrink-0 rounded-lg overflow-hidden border border-black/10">
                            <Image
                              src={item.src}
                              alt={item.caption}
                              fill
                              sizes="80px"
                              className="object-cover"
                            />
                          </div>
                          <select
                            value={item.src}
                            onChange={(e) =>
                              setEditingProject({
                                ...editingProject,
                                gallery: editingProject.gallery.map((g, i) =>
                                  i === idx ? { ...g, src: e.target.value } : g
                                ),
                              })
                            }
                            className="flex-1 border-b border-black/20 py-1.5 text-xs bg-transparent focus:border-[#FF4D00] focus:outline-none"
                          >
                            {ASSET_PICKER.map((asset) => (
                              <option key={asset} value={asset}>
                                {asset}
                              </option>
                            ))}
                          </select>
                          <button
                            type="button"
                            onClick={() =>
                              setEditingProject({
                                ...editingProject,
                                gallery: editingProject.gallery.filter(
                                  (_, i) => i !== idx
                                ),
                              })
                            }
                            aria-label="Remove gallery image"
                            className="text-[#66645E] hover:text-[#FF4D00] cursor-pointer"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>

                        <input
                          type="text"
                          value={item.caption}
                          onChange={(e) =>
                            setEditingProject({
                              ...editingProject,
                              gallery: editingProject.gallery.map((g, i) =>
                                i === idx
                                  ? { ...g, caption: e.target.value }
                                  : g
                              ),
                            })
                          }
                          placeholder="Image caption"
                          className="w-full border-b border-black/15 py-1 text-xs font-medium focus:border-[#FF4D00] focus:outline-none"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="shrink-0 px-5 sm:px-8 py-4 border-t border-black/10 bg-white flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                {projectStep > 0 && (
                  <button
                    type="button"
                    onClick={() => setProjectStep((s) => s - 1)}
                    className="inline-flex items-center gap-1 rounded-full border border-black/15 px-4 py-2 text-xs font-medium cursor-pointer"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                    Prev
                  </button>
                )}
                {projectStep < 2 && (
                  <button
                    type="button"
                    onClick={() => setProjectStep((s) => s + 1)}
                    className="inline-flex items-center gap-1 rounded-full border border-black/15 px-4 py-2 text-xs font-medium cursor-pointer"
                  >
                    Next
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setEditingProject(null)}
                  className="rounded-full border border-black/15 px-5 py-2.5 text-xs font-medium hover:border-[#0A0A0A] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={requestSaveProject}
                  className="rounded-full bg-[#FF4D00] px-6 py-2.5 text-xs font-semibold text-white hover:bg-[#0A0A0A] transition-colors cursor-pointer"
                >
                  Save Project
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SLIDE-OVER DRAWER: ADD / EDIT TEAM MEMBER */}
      {editingMember && (
        <div
          className="fixed inset-0 z-40 bg-black/45 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Edit team member"
        >
          <div className="w-full max-w-md bg-white h-full max-h-screen shadow-2xl flex flex-col overflow-hidden">
            <div className="shrink-0 px-6 sm:px-8 pt-6 pb-4 border-b border-black/10 flex items-center justify-between">
              <h2 className="font-display text-xl font-semibold">
                {editingMember.name ? editingMember.name : "Add Team Member"}
              </h2>
              <button
                type="button"
                onClick={() => setEditingMember(null)}
                aria-label="Close drawer"
                className="h-9 w-9 rounded-full border border-black/15 flex items-center justify-center hover:border-[#FF4D00]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 min-h-0 overflow-y-auto px-6 sm:px-8 py-6 space-y-5">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-[0.12em] mb-2">
                    PORTRAIT PHOTO
                  </label>
                  <select
                    value={editingMember.image}
                    onChange={(e) =>
                      setEditingMember({
                        ...editingMember,
                        image: e.target.value,
                      })
                    }
                    className="w-full border-b-2 border-[#0A0A0A] py-2 text-xs font-medium bg-transparent focus:border-[#FF4D00] focus:outline-none"
                  >
                    {[
                      "/images/team-1.jpg",
                      "/images/team-2.jpg",
                      "/images/team-3.jpg",
                      "/images/team-4.jpg",
                      "/images/team-5.jpg",
                      "/images/team-6.jpg",
                    ].map((img) => (
                      <option key={img} value={img}>
                        {img}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-[0.12em] mb-2">
                    FULL NAME *
                  </label>
                  <input
                    type="text"
                    value={editingMember.name}
                    onChange={(e) =>
                      setEditingMember({
                        ...editingMember,
                        name: e.target.value,
                      })
                    }
                    placeholder="e.g. Kondwani Banda"
                    className="w-full border-b-2 border-[#0A0A0A] py-2 text-sm font-medium focus:border-[#FF4D00] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-[0.12em] mb-2">
                    ROLE / TITLE *
                  </label>
                  <input
                    type="text"
                    value={editingMember.role}
                    onChange={(e) =>
                      setEditingMember({
                        ...editingMember,
                        role: e.target.value,
                      })
                    }
                    placeholder="e.g. Project Architect"
                    className="w-full border-b-2 border-[#0A0A0A] py-2 text-sm font-medium focus:border-[#FF4D00] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-[0.12em] mb-2">
                    SPECIALTY FOCUS
                  </label>
                  <input
                    type="text"
                    value={editingMember.focus}
                    onChange={(e) =>
                      setEditingMember({
                        ...editingMember,
                        focus: e.target.value,
                      })
                    }
                    placeholder="e.g. 3D BIM & Concrete Detailing"
                    className="w-full border-b-2 border-[#0A0A0A] py-2 text-sm font-medium focus:border-[#FF4D00] focus:outline-none"
                  />
                </div>
            </div>

            <div className="shrink-0 px-6 sm:px-8 py-4 border-t border-black/10 bg-white flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setEditingMember(null)}
                className="rounded-full border border-black/15 px-5 py-2.5 text-xs font-medium cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  if (!editingMember.name.trim()) return;
                  setConfirmModal({
                    title: `Save "${editingMember.name}"?`,
                    message: "Update the Studio Team directory on About Us.",
                    confirmLabel: "Save Member",
                    onConfirm: () => {
                      setTeamMembers((prev) => {
                        const exists = prev.some(
                          (m) => m.id === editingMember.id
                        );
                        return exists
                          ? prev.map((m) =>
                              m.id === editingMember.id ? editingMember : m
                            )
                          : [...prev, editingMember];
                      });
                      setEditingMember(null);
                      setConfirmModal(null);
                      showToast(`${editingMember.name} saved.`);
                    },
                  });
                }}
                className="rounded-full bg-[#FF4D00] px-6 py-2.5 text-xs font-semibold text-white hover:bg-[#0A0A0A] transition-colors cursor-pointer"
              >
                Save Member
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SLIDE-OVER DRAWER: ADD / EDIT SERVICE */}
      {editingService && (
        <div
          className="fixed inset-0 z-40 bg-black/45 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Edit service"
        >
          <div className="w-full max-w-md bg-white h-full max-h-screen shadow-2xl flex flex-col overflow-hidden">
            <div className="shrink-0 px-6 sm:px-8 pt-6 pb-4 border-b border-black/10 flex items-center justify-between">
              <h2 className="font-display text-xl font-semibold">
                {editingService.title ? editingService.title : "Add Service"}
              </h2>
              <button
                type="button"
                onClick={() => setEditingService(null)}
                aria-label="Close drawer"
                className="h-9 w-9 rounded-full border border-black/15 flex items-center justify-center hover:border-[#FF4D00]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 min-h-0 overflow-y-auto px-6 sm:px-8 py-6 space-y-5">
                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-[0.12em] mb-2">
                      NUMBER
                    </label>
                    <input
                      type="text"
                      value={editingService.num}
                      onChange={(e) =>
                        setEditingService({
                          ...editingService,
                          num: e.target.value,
                        })
                      }
                      className="w-full border-b-2 border-[#0A0A0A] py-2 text-sm font-medium focus:border-[#FF4D00] focus:outline-none"
                    />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-[11px] font-bold uppercase tracking-[0.12em] mb-2">
                      IMAGE
                    </label>
                    <select
                      value={editingService.image}
                      onChange={(e) =>
                        setEditingService({
                          ...editingService,
                          image: e.target.value,
                        })
                      }
                      className="w-full border-b-2 border-[#0A0A0A] py-2 text-xs font-medium bg-transparent focus:border-[#FF4D00] focus:outline-none"
                    >
                      {ASSET_PICKER.map((asset) => (
                        <option key={asset} value={asset}>
                          {asset}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-[0.12em] mb-2">
                    SERVICE TITLE *
                  </label>
                  <input
                    type="text"
                    value={editingService.title}
                    onChange={(e) =>
                      setEditingService({
                        ...editingService,
                        title: e.target.value,
                      })
                    }
                    placeholder="e.g. Urban Masterplanning"
                    className="w-full border-b-2 border-[#0A0A0A] py-2 text-sm font-medium focus:border-[#FF4D00] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-[0.12em] mb-2">
                    TAGLINE
                  </label>
                  <input
                    type="text"
                    value={editingService.tagline}
                    onChange={(e) =>
                      setEditingService({
                        ...editingService,
                        tagline: e.target.value,
                      })
                    }
                    placeholder="e.g. Masterplans & Site Grids"
                    className="w-full border-b-2 border-[#0A0A0A] py-2 text-sm font-medium focus:border-[#FF4D00] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-[0.12em] mb-2">
                    SHORT DESCRIPTION
                  </label>
                  <textarea
                    rows={3}
                    value={editingService.description}
                    onChange={(e) =>
                      setEditingService({
                        ...editingService,
                        description: e.target.value,
                      })
                    }
                    className="w-full border-b-2 border-[#0A0A0A] py-2 text-sm font-medium focus:border-[#FF4D00] focus:outline-none resize-none"
                  />
                </div>
            </div>

            <div className="shrink-0 px-6 sm:px-8 py-4 border-t border-black/10 bg-white flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setEditingService(null)}
                className="rounded-full border border-black/15 px-5 py-2.5 text-xs font-medium cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  if (!editingService.title.trim()) return;
                  setConfirmModal({
                    title: `Save "${editingService.title}"?`,
                    message: "Update the Services list across the site.",
                    confirmLabel: "Save Service",
                    onConfirm: () => {
                      setServicesList((prev) => {
                        const exists = prev.some(
                          (s) => s.id === editingService.id
                        );
                        return exists
                          ? prev.map((s) =>
                              s.id === editingService.id ? editingService : s
                            )
                          : [...prev, editingService];
                      });
                      setEditingService(null);
                      setConfirmModal(null);
                      showToast(`${editingService.title} saved.`);
                    },
                  });
                }}
                className="rounded-full bg-[#FF4D00] px-6 py-2.5 text-xs font-semibold text-white hover:bg-[#0A0A0A] transition-colors cursor-pointer"
              >
                Save Service
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CONFIRMATION MODAL */}
      {confirmModal && (
        <div
          className="fixed inset-0 z-50 bg-black/55 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={confirmModal.title}
        >
          <div className="w-full max-w-md rounded-2xl bg-white p-6 sm:p-8 shadow-2xl border border-black/10">
            <div className="flex items-start gap-3">
              <AlertTriangle className="h-6 w-6 text-[#FF4D00] shrink-0 mt-0.5" />
              <div>
                <h3 className="font-display text-xl font-semibold text-[#0A0A0A]">
                  {confirmModal.title}
                </h3>
                <p className="mt-2 text-sm text-[#52504B] leading-relaxed">
                  {confirmModal.message}
                </p>
              </div>
            </div>

            <div className="mt-7 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setConfirmModal(null)}
                className="rounded-full border border-black/15 px-5 py-2.5 text-xs font-medium text-[#0A0A0A] hover:border-[#0A0A0A] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmModal.onConfirm}
                className="rounded-full bg-[#FF4D00] px-6 py-2.5 text-xs font-semibold text-white hover:bg-[#0A0A0A] transition-colors cursor-pointer"
              >
                {confirmModal.confirmLabel}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
