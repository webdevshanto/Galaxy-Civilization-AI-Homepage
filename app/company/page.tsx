import type { Metadata } from "next";
import { GalaxyHome } from "@/components/galaxy-home";

export const metadata: Metadata = {
  title: "Company Setup | Galaxy Civilization AI",
};

export default function CompanyPage() {
  return <GalaxyHome view="company" />;
}
