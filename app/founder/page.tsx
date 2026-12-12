import type { Metadata } from "next";
import { GalaxyHome } from "@/components/galaxy-home";

export const metadata: Metadata = {
  title: "Founder & CEO | Galaxy Civilization AI",
};

export default function FounderPage() {
  return <GalaxyHome view="founder" />;
}
