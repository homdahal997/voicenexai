import BrandLogo from "@/components/BrandLogo";

const footerLinks = [
  { label: "Features", href: "#features" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Use Cases", href: "#use-cases" },
  { label: "Plans", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="relative pt-20 pb-8">
      <div className="section-divider" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12 grid gap-10 rounded-3xl glass p-8 lg:grid-cols-[1.2fr_0.8fr_0.8fr]">
          <div>
            <a href="#" className="inline-flex" aria-label="VoiceNex AI home">
              <BrandLogo size="footer" />
            </a>

            <p className="mt-5 max-w-md text-sm leading-7 text-gray-400">
              AI voice automation for businesses and partners who want faster answer
              times, cleaner intake, smarter routing, and a better way to turn calls
              into next steps.
            </p>

            <div className="mt-6 inline-flex rounded-full border border-purple-400/25 bg-purple-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-purple-200">
              Powered by white-label infrastructure from PulsyAI
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Navigate</h4>
            <ul className="space-y-2.5">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-purple-400 transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Next Step</h4>
            <ul className="space-y-2.5">
              {[
                {
                  label: "Get started",
                  href: "https://app.voicenexai.com",
                },
                {
                  label: "Explore platform details",
                  href: "https://www.pulsyai.com/?via=hom",
                },
                {
                  label: "Review plans",
                  href: "#pricing",
                },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="text-gray-400 hover:text-purple-400 transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-500 text-sm">
              © {new Date().getFullYear()} VoiceNex AI. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <a href="#faq" className="text-gray-500 hover:text-gray-300 transition-colors text-sm">
                FAQ
              </a>
              <a href="#contact" className="text-gray-500 hover:text-gray-300 transition-colors text-sm">
                Contact
              </a>
              <a
                href="https://www.pulsyai.com/?via=hom"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-500 hover:text-gray-300 transition-colors text-sm"
              >
                Platform Details
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
