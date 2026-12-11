import type { Metadata } from "next";
import Link from "next/link";
import HeroSection from "@/components/HeroSection";
import FeaturesSection from "@/components/FeaturesSection";
import IOSSection from "@/components/IOSSection";
import AndroidSection from "@/components/AndroidSection";
import DownloadSection from "@/components/DownloadSection";
import CTASection from "@/components/CTASection";
import { absoluteUrl, createMetadata, seo } from "@/app/seo";

export const metadata: Metadata = createMetadata({
  description:
    "Bring your gaming group together in ManaCamp. See who’s online, chat with friends, and jump into live voice and screen sharing sessions on Windows and iOS.",
  keywords: [
    ...seo.defaultKeywords,
    "community software",
    "live sessions",
    "desktop community app",
  ],
});

export default function Home() {
  const homeJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": absoluteUrl("/#website"),
        url: seo.siteUrl,
        name: seo.siteName,
        description: seo.defaultDescription,
      },
      {
        "@type": "SoftwareApplication",
        "@id": absoluteUrl("/#app"),
        name: seo.siteName,
        applicationCategory: "CommunicationApplication",
        operatingSystem: "Windows, iOS",
        downloadUrl: absoluteUrl("/download"),
        url: seo.siteUrl,
        description: seo.defaultDescription,
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
        publisher: {
          "@type": "Organization",
          name: seo.siteName,
          url: seo.siteUrl,
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd) }}
      />
      <HeroSection />
      <section aria-labelledby="getting-started-heading" className="section-divider py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-7 sm:mb-9">
            <span className="eyebrow-pill text-xs uppercase tracking-[0.28em] mb-4">Getting started</span>
            <h2 id="getting-started-heading" className="text-3xl sm:text-4xl font-bold text-white mb-3 text-balance">
              Bring your crew. <span className="gradient-text">Make it your camp.</span>
            </h2>
            <p className="text-text-secondary max-w-2xl mx-auto leading-relaxed">
              Try ManaCamp for one game night. No need to move your entire community.
            </p>
          </div>
          <ol className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
            <li className="panel rounded-2xl p-5 sm:p-6">
              <span aria-hidden="true" className="icon-tile flex items-center justify-center w-9 h-9 rounded-xl text-accent-primary font-semibold mb-4">1</span>
              <h3 className="text-lg font-semibold text-white mb-2">Get ManaCamp</h3>
              <p className="text-sm text-text-secondary leading-relaxed mb-4">Install the app on Windows or iPhone and iPad, then create your account.</p>
              <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm font-medium">
                <Link href="/download" className="text-accent-primary hover:text-white underline underline-offset-4">Windows</Link>
                <a href="https://apps.apple.com/us/app/manacamp/id6761014896" target="_blank" rel="noopener noreferrer" className="text-accent-primary hover:text-white underline underline-offset-4">App Store</a>
              </div>
            </li>
            <li className="panel rounded-2xl p-5 sm:p-6">
              <span aria-hidden="true" className="icon-tile flex items-center justify-center w-9 h-9 rounded-xl text-accent-warm-soft font-semibold mb-4">2</span>
              <h3 className="text-lg font-semibold text-white mb-2">Invite your crew</h3>
              <p className="text-sm text-text-secondary leading-relaxed mb-4">Create a channel and share an invite link with a few friends. If you were invited, open that invitation and follow the join prompts.</p>
              <Link href="/support" className="text-sm font-medium text-accent-primary hover:text-white underline underline-offset-4">Getting started help</Link>
            </li>
            <li className="panel rounded-2xl p-5 sm:p-6">
              <span aria-hidden="true" className="icon-tile flex items-center justify-center w-9 h-9 rounded-xl text-emerald-300 font-semibold mb-4">3</span>
              <h3 className="text-lg font-semibold text-white mb-2">Hang out together</h3>
              <p className="text-sm text-text-secondary leading-relaxed mb-4">Send a message, jump into voice, and share what you are playing. Keep the conversation going between game nights.</p>
              <Link href="/support/join-a-voice-or-video-conversation" className="text-sm font-medium text-accent-primary hover:text-white underline underline-offset-4">Join a live conversation</Link>
            </li>
          </ol>
          <p className="mt-6 text-center text-sm text-text-muted leading-relaxed">Free to download and get started. Premium upgrades include Groups, Bots and 1080p screen sharing.</p>
        </div>
      </section>
      <FeaturesSection />
      <IOSSection />
      <AndroidSection />
      <DownloadSection />
      <CTASection />
    </>
  );
}
