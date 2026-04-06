"use client";

import { useEffect, useState } from "react";

import BrandLogo from "@/components/BrandLogo";

const navLinks = [
  { label: "Features", href: "#features" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Use Cases", href: "#use-cases" },
  { label: "Plans", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    let ticking = false;

    const updateScrollState = () => {
      const scrollTop = window.scrollY;
      const scrollableHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      setIsScrolled(scrollTop > 8);
      setScrollProgress(
        scrollableHeight > 0 ? (scrollTop / scrollableHeight) * 100 : 0,
      );
      ticking = false;
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(updateScrollState);
    };

    updateScrollState();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "border-b border-white/12 bg-black/82 shadow-[0_16px_45px_rgba(0,0,0,0.34)] backdrop-blur-2xl"
          : "border-b border-white/8 bg-black/68 backdrop-blur-xl"
      }`}
    >
      <div className="absolute inset-x-0 top-0 h-[2px] bg-white/6" aria-hidden="true">
        <div
          className="h-full rounded-full bg-gradient-to-r from-fuchsia-400 via-purple-500 to-violet-600 transition-[width] duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <div className="mx-auto max-w-[90rem] px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 py-3">
          <a
            href="#"
            className="flex shrink-0 items-center gap-3"
            aria-label="VoiceNex AI home"
          >
            <BrandLogo priority />
            <span className="hidden whitespace-nowrap rounded-full border border-purple-400/20 bg-purple-500/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-purple-200 2xl:inline-flex">
              White-Label AI Voice
            </span>
          </a>

          <nav className="hidden flex-1 items-center justify-center gap-6 xl:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="whitespace-nowrap text-sm font-medium text-gray-300 transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden shrink-0 items-center gap-3 xl:flex">
            <a
              href="https://www.pulsyai.com/?via=hom"
              target="_blank"
              rel="noopener noreferrer"
              className="cta-secondary whitespace-nowrap px-5 py-3 text-sm"
            >
              Platform
            </a>
            <a
              href="https://app.voicenexai.com"
              target="_blank"
              rel="noopener noreferrer"
              className="cta-primary glow-sm whitespace-nowrap px-5 py-3 text-sm"
            >
              Get Started
            </a>
          </div>

          <div className="xl:hidden">
            <button
              type="button"
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMobileMenuOpen((open) => !open)}
              className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white"
            >
              {mobileMenuOpen ? "Close" : "Menu"}
            </button>
            {mobileMenuOpen && (
              <div className="absolute left-4 right-4 top-full mt-3 rounded-3xl glass p-4 shadow-2xl shadow-black/40 xl:hidden">
                <div className="flex flex-col gap-4">
                  {navLinks.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="text-sm font-medium text-gray-300 hover:text-white"
                    >
                      {link.label}
                    </a>
                  ))}
                  <a
                    href="https://www.pulsyai.com/?via=hom"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMobileMenuOpen(false)}
                    className="cta-secondary text-center text-sm"
                  >
                    Platform
                  </a>
                  <a
                    href="https://app.voicenexai.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMobileMenuOpen(false)}
                    className="cta-primary text-center text-sm"
                  >
                    Get Started
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
