import type { Metadata } from "next";
import { GalaxyHome } from "@/components/galaxy-home";

export const metadata: Metadata = {
  title: "About | Galaxy Civilization AI",
};

export default function AboutPage() {
  return <GalaxyHome view="about" />;
}
