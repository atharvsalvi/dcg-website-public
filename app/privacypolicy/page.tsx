import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy | DJSCE Consulting Group (DCG)",
  description:
    "Official Privacy Policy of the DJSCE Consulting Group (DCG). Details regarding the collection of user data for event management and resource allocation.",
  keywords: [
    "DCG privacy policy",
    "DJSCE Consulting Group privacy",
    "data protection",
    "student consulting club privacy",
    "information usage policy",
  ],
  alternates: {
    canonical: "https://djsconsulting.app/privacy-policy",
  },
  openGraph: {
    title: "Privacy Policy | DCG",
    description:
      "Official Privacy Policy governing the processing of personal data for DJSCE Consulting Group events and resources.",
    url: "https://djsconsulting.app/privacy-policy",
    siteName: "DJSCE Consulting Group",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy | DCG",
    description:
      "Official Privacy Policy detailing data practices for the DJSCE Consulting Group.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function PrivacyPolicy() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Privacy Policy | DJSCE Consulting Group",
    description:
      "Privacy Policy governing data collection at signup and onboarding for event management and resource allocation.",
    url: "https://djsconsulting.app/privacy-policy",
    publisher: {
      "@type": "Organization",
      name: "DJSCE Consulting Group",
      logo: {
        "@type": "ImageObject",
        url: "https://djsconsulting.app/logo.png",
      },
    },
  };

  const sections = [
    { id: "introduction", title: "Introduction" },
    { id: "data-collection", title: "1. Data Collection Tiers" },
    { id: "data-utilization", title: "2. How We Use Your Data" },
    { id: "data-sharing", title: "3. Data Sharing & Third Parties" },
    { id: "security", title: "4. Data Security" },
    { id: "user-rights", title: "5. Your Rights" },
    { id: "updates", title: "6. Policy Modifications" },
    { id: "contact", title: "7. Contact Information" },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="min-h-screen bg-black text-gray-300 pt-20 lg:pt-32 pb-20 px-6 md:px-16 relative scroll-smooth">
        <nav className="lg:hidden sticky top-0 z-20 bg-black/90 backdrop-blur-md border-b border-zinc-800 py-4 mb-8 -mx-6 md:-mx-16 px-6 md:px-16 flex overflow-x-auto whitespace-nowrap gap-6 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          {sections.map((section) => (
            <Link
              key={section.id}
              href={`#${section.id}`}
              className="text-sm font-medium text-gray-400 hover:text-[#EDCBA8] transition-colors duration-200"
            >
              {section.title}
            </Link>
          ))}
        </nav>

        <div className="flex flex-col lg:flex-row items-start relative w-full lg:gap-16">
          <aside className="hidden lg:flex flex-col sticky top-32 w-64 shrink-0 max-h-[calc(100vh-10rem)] overflow-y-auto border-r border-zinc-800 pr-8 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
            <h3 className="text-white font-bold text-xl mb-6 tracking-wide">Contents</h3>
            <nav className="flex flex-col space-y-3 pb-8">
              {sections.map((section) => (
                <Link
                  key={section.id}
                  href={`#${section.id}`}
                  className="text-sm text-gray-400 hover:text-[#EDCBA8] transition-colors duration-200"
                >
                  {section.title}
                </Link>
              ))}
            </nav>
          </aside>

          {/* Main Content Area */}
          <main className="w-full flex-1 leading-relaxed text-left md:text-justify md:hyphens-auto space-y-16">
            {/* Header */}
            <div className="border-b border-zinc-800 pb-8">
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
                Privacy Policy
              </h1>
              <p className="text-gray-400">
                <span className="font-semibold text-white">Last Updated:</span> 22 March 2026
              </p>
            </div>

            <section id="introduction" className="scroll-mt-24">
              <h2 className="text-2xl font-semibold text-white mb-4">Introduction</h2>
              <p>
                DJS Consulting Group (“DCG”, “we”, “our”, or “us”) is a student-led organization 
                within Dwarkadas J. Sanghvi College of Engineering. We collect only the data 
                necessary to manage our events and provide resources. By using our platform, 
                you consent to the practices described in this policy.
              </p>
            </section>

            <section id="data-collection" className="scroll-mt-24">
              <h2 className="text-2xl font-semibold text-white mb-4">1. Data Collection Tiers</h2>
              <p className="mb-4">We collect personal information at two specific stages of engagement:</p>
              <ul className="list-disc pl-8 space-y-4 marker:text-[#EDCBA8]">
                <li>
                  <strong>Signup:</strong> We collect your <span className="text-white">email address</span>. 
                  This is the only information required to access free DCG resources.
                </li>
                <li>
                  <strong>Onboarding:</strong> We collect your <span className="text-white">name, college name, branch, 
                  year, and other demographic details</span>. This step is mandatory for accessing paid 
                  resources or participating in DCG-organized events.
                </li>
              </ul>
            </section>

            <section id="data-utilization" className="scroll-mt-24">
              <h2 className="text-2xl font-semibold text-white mb-4">2. How We Use Your Data</h2>
              <p className="mb-4">
                The data collected is used strictly for the following purposes and <strong>nothing else</strong>:
              </p>
              <ul className="list-disc pl-8 space-y-2 marker:text-[#EDCBA8]">
                <li>Executing and managing DCG events.</li>
                <li>Maintaining internal user information and records.</li>
                <li>Resource allocation and logistical planning.</li>
              </ul>
            </section>

            <section id="data-sharing" className="scroll-mt-24">
              <h2 className="text-2xl font-semibold text-white mb-4">3. Data Sharing & Third Parties</h2>
              <p>
                DCG does not sell, trade, or distribute your personal data to third parties for 
                commercial purposes. Data is only shared internally with authorized members 
                for event management or with necessary infrastructure providers (such as hosting 
                services) to keep the platform operational.
              </p>
            </section>

            <section id="security" className="scroll-mt-24">
              <h2 className="text-2xl font-semibold text-white mb-4">4. Data Security</h2>
              <p>
                We implement industry-standard security measures, including SSL encryption, to 
                protect your data. While we strive for maximum security, no transmission over 
                the internet is 100% secure; users provide data at their own risk.
              </p>
            </section>

            <section id="user-rights" className="scroll-mt-24">
              <h2 className="text-2xl font-semibold text-white mb-4">5. Your Rights</h2>
              <p>
                You have the right to access, correct, or request the deletion of your personal 
                information. To exercise these rights, please contact the DCG core committee via 
                the email provided below.
              </p>
            </section>

            <section id="updates" className="scroll-mt-24">
              <h2 className="text-2xl font-semibold text-white mb-4">6. Policy Modifications</h2>
              <p>
                DCG reserves the right to update this policy to reflect changes in our practices 
                or regulatory requirements. The "Last Updated" date at the top of this page 
                indicates the latest revision.
              </p>
            </section>

            <section id="contact" className="border-t border-zinc-800 pt-8 mt-12 scroll-mt-24">
              <h2 className="text-2xl font-semibold text-white mb-6">7. Contact Information</h2>
              <div className="bg-zinc-900 p-8 rounded-lg border border-zinc-800">
                <h3 className="text-xl font-bold text-white mb-4">DJS Consulting Group (DCG)</h3>
                <address className="not-italic text-gray-400 space-y-2 text-sm leading-relaxed">
                  <p>Dwarkadas J. Sanghvi College of Engineering</p>
                  <p>Vile Parle (West), Mumbai, Maharashtra 400056</p>
                  <p>India</p>
                </address>
                <div className="mt-6 pt-6 border-t border-zinc-800">
                  <p className="text-gray-300">
                    📧 <span className="font-semibold text-white">Direct Inquiries:</span>{" "}
                    <Link
                      href="mailto:djsconsultancygroup@gmail.com"
                      className="text-[#EDCBA8] hover:text-[#d4af82] transition-colors ml-2 font-mono text-sm"
                    >
                      djsconsultancygroup@gmail.com
                    </Link>
                  </p>
                </div>
              </div>
            </section>
          </main>
        </div>
      </div>
    </>
  );
}