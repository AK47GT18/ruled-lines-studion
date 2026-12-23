import type { Metadata } from "next";
import CmsDashboard from "@/components/CmsDashboard";

export const metadata: Metadata = {
  title: "Studio CMS Dashboard — Ruled Lines Studio",
  description:
    "Manage Home, About Us, Projects, Services, Contact, Legal, and Media assets for Ruled Lines Studio.",
};

export default function CmsDashboardPage() {
  return <CmsDashboard />;
}
