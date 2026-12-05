import { ContactSection } from "@/components/ContactSection";
import { siteConfig } from "@/data/portfolio";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: `Contact — ${siteConfig.brandName}`,
  description: "Get in touch to start a project.",
};

export default function ContactPage() {
  return (
    <div className="pt-20">
      <ContactSection />
    </div>
  );
}
