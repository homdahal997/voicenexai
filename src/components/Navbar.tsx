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
  const closeMobileMenu = () => setMobileMenuOpen(false);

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

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const previousOverflow = document.body.style.overflow;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMobileMenu();
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 1280) {
        closeMobileMenu();
      }
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, [mobileMenuOpen]);

  return (
    <header
      className={`relative sticky top-0 z-50 transition-all duration-300 ${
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
              aria-controls="mobile-nav-panel"
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMobileMenuOpen((open) => !open)}
              className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white shadow-[0_10px_30px_rgba(0,0,0,0.25)]"
            >
              {mobileMenuOpen ? "Close" : "Menu"}
            </button>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="xl:hidden">
          <button
            type="button"
            aria-label="Close menu overlay"
            onClick={closeMobileMenu}
            className="fixed inset-0 top-[4.9rem] z-40 bg-black/70 backdrop-blur-sm"
          />
          <div
            id="mobile-nav-panel"
            className="fixed inset-x-4 top-[5.5rem] z-[60] max-h-[calc(100vh-6.5rem)] overflow-y-auto rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(35,18,59,0.98),rgba(18,8,31,0.98))] p-4 shadow-[0_28px_90px_rgba(0,0,0,0.55)]"
          >
            <div className="flex flex-col gap-3">
              <div className="rounded-[1.6rem] border border-white/8 bg-white/[0.04] p-2">
                <div className="flex flex-col gap-1">
                  {navLinks.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={closeMobileMenu}
                      className="rounded-[1rem] px-4 py-3 text-base font-semibold text-white/90 transition-colors hover:bg-white/[0.06] hover:text-white"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>

              <div className="grid gap-3 rounded-[1.6rem] border border-white/8 bg-white/[0.04] p-3">
                <a
                  href="https://www.pulsyai.com/?via=hom"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={closeMobileMenu}
                  className="cta-secondary min-h-12 justify-center text-center text-sm"
                >
                  Platform
                </a>
                <a
                  href="https://app.voicenexai.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={closeMobileMenu}
                  className="cta-primary min-h-12 justify-center text-center text-sm"
                >
                  Get Started
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
