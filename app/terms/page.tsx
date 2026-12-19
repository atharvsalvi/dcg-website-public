import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Service | DJSCE Consulting Group (DCG)",
  description:
    "Official Terms of Service for DJSCE Consulting Group regarding user data, event management, and resource allocation.",
  keywords: [
    "DCG terms of service",
    "DJSCE Consulting Group terms",
    "DCG data policy",
    "consulting club terms",
    "DJSCE consulting",
  ],
  alternates: {
    canonical: "https://djsconsulting.app/terms-of-service",
  },
  openGraph: {
    title: "Terms of Service | DCG",
    description:
      "Binding terms governing the use of DCG platforms, data collection for events, and resource access.",
    url: "https://djsconsulting.app/terms-of-service",
    siteName: "DJSCE Consulting Group",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Terms of Service | DCG",
    description:
      "Official Terms of Service for DJSCE Consulting Group website and organizational initiatives.",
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

export default function TermsAndConditions() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Terms of Service | DJSCE Consulting Group",
    description:
      "Terms of Service governing the use of DCG's platforms, focusing on data management for events and resource allocation.",
    url: "https://djsconsulting.app/terms-of-service",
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
    { id: "data-collection", title: "1. Data Collection" },
    { id: "resource-access", title: "2. Access to Resources" },
    { id: "data-usage", title: "3. Use of Data" },
    { id: "responsibilities", title: "4. Legal Responsibilities" },
    { id: "governing-law", title: "5. Governing Law" },
    { id: "contact", title: "6. Contact" },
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
                Terms of Service
              </h1>
              <p className="text-gray-400">
                <span className="font-semibold text-white">Last Updated:</span> 22 March 2026
              </p>
            </div>

            <section id="introduction" className="scroll-mt-24">
              <h2 className="text-2xl font-semibold text-white mb-4">Introduction</h2>
              <p className="mb-4">
                DJSCE Consulting Group (“DCG”) is a student-led organization. On the DCG website, we 
                trust that our platforms are used for respectful and trustworthy purposes. While 
                using this site, you agree to abide by these terms. DCG has the right to modify 
                these terms at our discretion. If you do not agree, please do not participate 
                on DCG sites.
              </p>
              <p className="text-sm text-gray-500 italic border-l-2 border-zinc-800 pl-4">
                By interacting with DCG, you agree to our terms and policies. If you dissent, 
                please terminate your use of the platform.
              </p>
            </section>

            <section id="data-collection" className="scroll-mt-24">
              <h2 className="text-2xl font-semibold text-white mb-4">1. Data Collection</h2>
              <p className="mb-4">
                We take data from users at two stages: Signup and Onboarding. At Signup, we 
                require your email. At Onboarding, we require additional data including your 
                name, college name, branch, year, and other relevant demographics.
              </p>
              <p className="text-sm text-gray-500 italic border-l-2 border-zinc-800 pl-4">
                We collect your email at signup, and your academic/demographic details during 
                onboarding to facilitate your use of the platform.
              </p>
            </section>

            <section id="resource-access" className="scroll-mt-24">
              <h2 className="text-2xl font-semibold text-white mb-4">2. Access to Resources</h2>
              <p className="mb-4">
                Access to DCG is tiered based on the information provided. For accessing 
                free DCG resources, only basic Signup (email) is required. For accessing 
                paid resources or participating in DCG-organized events, full Onboarding 
                (demographic and academic data) is required.
              </p>
              <p className="text-sm text-gray-500 italic border-l-2 border-zinc-800 pl-4">
                Basic signup lets you see free resources, but event participation and paid 
                content require you to complete the onboarding process.
              </p>
            </section>

            <section id="data-usage" className="scroll-mt-24">
              <h2 className="text-2xl font-semibold text-white mb-4">3. Use of Data</h2>
              <p className="mb-4">
                We use the data collected for carrying out events, maintaining user info, and 
                nothing else. The data is used strictly for event management and resource 
                allocation.
              </p>
              <p className="text-sm text-gray-500 italic border-l-2 border-zinc-800 pl-4">
                Your data is used only for managing events and allocating resources. We do 
                not use it for any other purpose.
              </p>
            </section>

            <section id="responsibilities" className="scroll-mt-24">
              <h2 className="text-2xl font-semibold text-white mb-4">4. Legal Risks and Responsibilities</h2>
              <p className="mb-4">
                All content and services are provided AS IS. DCG does not offer warranties of any 
                kind regarding accuracy or error-free performance. You agree to release DCG 
                from any claims arising from your use of the site. You are responsible for 
                providing accurate information during signup and onboarding.
              </p>
              <p className="text-sm text-gray-500 italic border-l-2 border-zinc-800 pl-4">
                You agree to be responsible for your use of DCG content and to provide 
                truthful information. DCG is not liable for damages related to your use 
                of the platform.
              </p>
            </section>

            <section id="governing-law" className="scroll-mt-24">
              <h2 className="text-2xl font-semibold text-white mb-4">5. Governing Law</h2>
              <p className="mb-4">
                These terms are governed by the laws of the Republic of India and the 
                institutional guidelines of Dwarkadas J. Sanghvi College of Engineering. 
                Any legal proceedings shall be located within the jurisdiction of 
                Mumbai, Maharashtra.
              </p>
            </section>

            <section id="contact" className="border-t border-zinc-800 pt-8 mt-12 scroll-mt-24">
              <h2 className="text-2xl font-semibold text-white mb-6">6. Contact Information</h2>
              <div className="bg-zinc-900 p-8 rounded-lg border border-zinc-800">
                <h3 className="text-xl font-bold text-white mb-4">DJS Consulting Group (DCG)</h3>
                <address className="not-italic text-gray-400 space-y-2 text-sm leading-relaxed">
                  <p>Dwarkadas J. Sanghvi College of Engineering</p>
                  <p>Vile Parle (West), Mumbai, Maharashtra 400056</p>
                </address>
                <div className="mt-6 pt-6 border-t border-zinc-800">
                  <p className="text-gray-300">
                    📧 <span className="font-semibold text-white">Email:</span>{" "}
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