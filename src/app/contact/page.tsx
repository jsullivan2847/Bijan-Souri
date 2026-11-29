import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { getSiteSettings } from "@/sanity/queries";

export const metadata: Metadata = { title: "Contact" };

export default async function ContactPage() {
  const settings = await getSiteSettings();
  return (
    <div className="space-y-10 px-5 pb-20 md:px-10">
      <div className="text-sm">
        {settings.email && (
          <p>
            <a href={`mailto:${settings.email}`} className="underline underline-offset-4">
              {settings.email}
            </a>
          </p>
        )}
        {settings.instagram && (
          <p>
            <a href={settings.instagram} className="underline underline-offset-4" rel="noopener noreferrer">
              Instagram
            </a>
          </p>
        )}
      </div>
      <ContactForm />
    </div>
  );
}
