// app/contact/page.tsx
import type { Metadata } from "next";
import ContactSection from "@/components/ContactSection";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with the DJSCE Consulting Group. Reach out for corporate collaborations, project inquiries, or membership details.",
  alternates: {
    canonical: "https://djsconsulting.app/contact",
  },
  openGraph: {
    title: "Contact Us | DCG",
    description: "Get in touch with the DJSCE Consulting Group. Reach out for collaborations or inquiries.",
    url: "https://djsconsulting.app/contact",
  },
};

export default function ContactPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact DCG",
    description: "Contact information for the DJSCE Consulting Group.",
    url: "https://djsconsulting.app/contact",
    mainEntity: {
      "@type": "Organization",
      name: "DJSCE Consulting Group",
      email: "contact@djsconsulting.app",
      telephone: "+91-1234567890", // Update with actual number if available
    }
  };

  return (
    <main className="flex flex-col flex-grow w-full bg-[#000000] text-foreground relative overflow-hidden selection:bg-[#EFD5B4]/20 selection:text-[#EFD5B4]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* Atmospheric Depth */}
      <div
        className="absolute top-[-10%] right-[-5%] w-[1000px] h-[1000px] rounded-full opacity-[0.08] blur-[140px] pointer-events-none z-0"
        style={{
          background: "radial-gradient(circle, #6D28D9 0%, transparent 70%)",
        }}
      ></div>
      
      {/* Removed min-h-screen, added flex-grow */}
      <div className="relative z-10 flex flex-col items-center w-full flex-grow">
        {/* Added flex-grow and padding to center the contact section beautifully */}
        <div className="w-full z-10">
          <ContactSection />
        </div>
      </div>
    </main>
  );
}