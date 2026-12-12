import type { Metadata } from "next";
import { GalaxyHome } from "@/components/galaxy-home";

export const metadata: Metadata = {
  title: "AI Models | Galaxy Civilization AI",
};

export default function ModelsPage() {
  return <GalaxyHome view="models" />;
}
