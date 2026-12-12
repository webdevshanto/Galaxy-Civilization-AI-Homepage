import type { Metadata } from "next";
import { GalaxyHome } from "@/components/galaxy-home";

export const metadata: Metadata = {
  title: "Model Release | Galaxy Civilization AI",
};

export default function DownloadPage() {
  return <GalaxyHome view="download" />;
}
